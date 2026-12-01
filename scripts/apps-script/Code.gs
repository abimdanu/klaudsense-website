// Google Apps Script backend for Klaudsense "Let's talk" contact requests.
// Temporarily routes notification emails to abimanyu@klaudsense.co.id for testing.

var NOTIFY_EMAIL = "abimanyu@klaudsense.co.id";
var TIMEZONE = "Asia/Jakarta";
var MAX_REQUESTS_PER_HOUR = 30;
var DUPLICATE_WINDOW_SECONDS = 600;

var ALLOWED_INTERESTS = {
  "AI Applications for Business": true,
  "Cloud Services": true,
  "Cyber Security": true,
  "Not sure yet": true,
};

function doGet() {
  return jsonResponse({
    ok: true,
    status: "ready",
    timezone: TIMEZONE,
  });
}

function doPost(e) {
  try {
    var payload = null;
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (raw) {
      payload = JSON.parse(raw);
    } else if (e && e.parameter && e.parameter.payload) {
      payload = JSON.parse(e.parameter.payload);
    } else if (e && e.parameter) {
      payload = {
        name: e.parameter.name,
        email: e.parameter.email,
        company: e.parameter.company,
        interests: (e.parameters && e.parameters.interests) || e.parameter.interests,
        message: e.parameter.message,
        consent: e.parameter.consent === "true" || e.parameter.consent === true,
        sourcePath: e.parameter.sourcePath,
        submittedAt: e.parameter.submittedAt,
        honeypot: e.parameter.honeypot,
      };
    } else {
      return jsonResponse({ ok: false, error: "Empty request body." });
    }
    return jsonResponse(handleContactRequest(payload));
  } catch (err) {
    return jsonResponse({ ok: false, error: "Invalid request payload." });
  }
}

function handleContactRequest(payload) {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  // Silently accept filled honeypot submissions without sending email.
  if (typeof payload.honeypot === "string" && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }

  var validated = validatePayload(payload);
  if (!validated.ok) {
    return { ok: false, error: validated.error };
  }

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (err) {
    return { ok: false, error: "The service is busy. Please try again in a moment." };
  }

  try {
    var cache = CacheService.getScriptCache();
    var dupKey = "cb_dup_email_" + hashKey(validated.emailKey);
    if (cache.get(dupKey)) {
      return { ok: true, duplicate: true };
    }

    var hourKey = "cb_hour_" + Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd-HH");
    var currentCount = Number(cache.get(hourKey) || "0");
    if (currentCount >= MAX_REQUESTS_PER_HOUR) {
      return {
        ok: false,
        error: "Too many requests right now. Please email us directly at info@klaudsense.co.id.",
      };
    }

    // Calendar time-blocking intentionally disabled; submissions notify by email only.
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: validated.email,
        subject: "New inquiry from " + validated.name + (validated.company ? " (" + validated.company + ")" : ""),
        body: buildNotificationBody(validated),
      });
    } catch (mailErr) {
      Logger.log("Notification email failed: " + mailErr);
      return {
        ok: false,
        error: "We could not send your request right now. Please email info@klaudsense.co.id.",
      };
    }

    cache.put(dupKey, "1", DUPLICATE_WINDOW_SECONDS);
    cache.put(hourKey, String(currentCount + 1), 3600);

    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function validatePayload(payload) {
  var name = cleanString(payload.name, 100);
  if (!name) {
    return { ok: false, error: "Please enter your name." };
  }

  var rawEmail = cleanString(payload.email || payload.contact, 120);
  if (!rawEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail)) {
    return { ok: false, error: "Enter a valid work email address." };
  }

  var company = cleanString(payload.company, 120);
  if (!company) {
    return { ok: false, error: "Please enter your company name." };
  }

  var rawInterests = [];
  if (Array.isArray(payload.interests)) {
    rawInterests = payload.interests;
  } else if (typeof payload.interests === "string" && payload.interests.trim()) {
    rawInterests = payload.interests.split(",");
  } else if (typeof payload.interest === "string" && payload.interest.trim()) {
    rawInterests = payload.interest.split(",");
  }

  var interests = [];
  for (var i = 0; i < rawInterests.length; i++) {
    var item = cleanString(rawInterests[i], 80);
    if (!item || !ALLOWED_INTERESTS[item]) {
      return { ok: false, error: "Invalid interest selection." };
    }
    if (interests.indexOf(item) === -1) {
      interests.push(item);
    }
  }

  var message = cleanString(payload.message, 1000);

  if (payload.consent !== true) {
    return { ok: false, error: "Consent is required before sending a request." };
  }

  return {
    ok: true,
    name: name,
    email: rawEmail,
    emailKey: rawEmail.toLowerCase(),
    company: company,
    interests: interests,
    message: message,
    sourcePath: cleanString(payload.sourcePath, 200) || "/",
    submittedAt: cleanString(payload.submittedAt, 64) || new Date().toISOString(),
  };
}

function buildNotificationBody(v) {
  var wibTime = Utilities.formatDate(new Date(v.submittedAt), TIMEZONE, "yyyy-MM-dd HH:mm:ss") + " WIB";
  var interestText = v.interests.length > 0 ? v.interests.join(", ") : "Not specified";
  var lines = [
    "New Let's talk inquiry from klaudsense.co.id",
    "",
    "Name: " + v.name,
    "Work email: " + v.email,
    "Company: " + v.company,
    "Interested in: " + interestText,
    "Challenge / message: " + (v.message || "None"),
    "",
    "Submitted at: " + wibTime + " (" + v.submittedAt + ")",
    "Source page: " + v.sourcePath,
    "Consent: Agreed",
  ];
  return lines.join("\n");
}

function cleanString(val, maxLen) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function hashKey(input) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input);
  return bytes
    .map(function (b) {
      var hex = (b < 0 ? b + 256 : b).toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    })
    .join("")
    .slice(0, 32);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the Apps Script editor to authorize Mail permissions and test notification delivery.
function testRequest() {
  var result = handleContactRequest({
    name: "Test Visitor",
    email: "visitor@example.com",
    company: "Test Company",
    interests: ["AI Applications for Business", "Cloud Services"],
    message: "Checking email notification integration.",
    consent: true,
    timezone: TIMEZONE,
    sourcePath: "/",
    submittedAt: new Date().toISOString(),
    honeypot: "",
  });
  Logger.log(JSON.stringify(result));
}
