// Google Apps Script backend for Klaudsense "Let's talk" callback requests.
// Creates Google Calendar follow-up events on a dedicated team calendar without inviting visitors.

var CALENDAR_ID = "REPLACE_WITH_DEDICATED_CALENDAR_ID@group.calendar.google.com";
var NOTIFY_EMAIL = ""; // Optional: set an internal email address to also receive callback notifications.

var TIMEZONE = "Asia/Jakarta";
var TZ_OFFSET = "+07:00";
var MAX_REQUESTS_PER_HOUR = 30;
var DUPLICATE_WINDOW_SECONDS = 600;
var MAX_DAYS_AHEAD = 30;

var ALLOWED_INTERESTS = {
  "": true,
  "AI Applications for Business": true,
  "Cloud Services": true,
  "Cyber Security": true,
  "Not sure yet": true,
};

var WINDOWS = {
  morning: { startHour: "09", endHour: "12", startNum: 9, endNum: 12, label: "Morning (09:00-12:00 WIB)" },
  afternoon: { startHour: "13", endHour: "17", startNum: 13, endNum: 17, label: "Afternoon (13:00-17:00 WIB)" },
  any: { startHour: "09", endHour: "17", startNum: 9, endNum: 17, label: "Any time (09:00-17:00 WIB)" },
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
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "";
    if (!raw) {
      return jsonResponse({ ok: false, error: "Empty request body." });
    }
    var payload = JSON.parse(raw);
    return jsonResponse(handleCallbackRequest(payload));
  } catch (err) {
    return jsonResponse({ ok: false, error: "Invalid request payload." });
  }
}

function handleCallbackRequest(payload) {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  // Silently accept filled honeypot submissions without creating events.
  if (typeof payload.honeypot === "string" && payload.honeypot.trim().length > 0) {
    return { ok: true, days: 0, window: "" };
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
    var dupKey = "cb_dup_" + validated.channel + "_" + hashKey(validated.contactKey);
    if (cache.get(dupKey)) {
      return { ok: true, duplicate: true };
    }

    var hourKey = "cb_hour_" + Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd-HH");
    var currentCount = Number(cache.get(hourKey) || "0");
    if (currentCount >= MAX_REQUESTS_PER_HOUR) {
      return {
        ok: false,
        error: "Too many requests right now. Please message us on WhatsApp or email info@klaudsense.co.id.",
      };
    }

    var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
    if (!calendar) {
      return { ok: false, error: "Callback calendar is not configured." };
    }

    var win = WINDOWS[validated.preferredTime];
    var eventDates = resolveEventDates(validated.preferredDay);
    var total = eventDates.length;

    for (var i = 0; i < total; i++) {
      var dateStr = eventDates[i];
      var start = new Date(dateStr + "T" + win.startHour + ":00:00" + TZ_OFFSET);
      var end = new Date(dateStr + "T" + win.endHour + ":00:00" + TZ_OFFSET);

      var channelLabel = validated.channel === "whatsapp" ? "WhatsApp" : "Email";
      var trySuffix = total > 1 ? " · try " + (i + 1) + "/" + total : "";
      var title = "Callback: " + validated.name + " · " + channelLabel + " · " + win.label + trySuffix;

      var location = validated.channel === "whatsapp"
        ? "https://wa.me/" + validated.normalizedContact
        : "mailto:" + validated.normalizedContact;

      var description = buildEventDescription(validated, win.label, total);

      var event = calendar.createEvent(title, start, end, {
        description: description,
        location: location,
      });
      event.addPopupReminder(10);
    }

    if (NOTIFY_EMAIL && NOTIFY_EMAIL.trim()) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL.trim(),
          subject: "New callback request: " + validated.name,
          body: buildEventDescription(validated, win.label, total),
        });
      } catch (mailErr) {
        Logger.log("Notification email failed: " + mailErr);
      }
    }

    cache.put(dupKey, "1", DUPLICATE_WINDOW_SECONDS);
    cache.put(hourKey, String(currentCount + 1), 3600);

    return {
      ok: true,
      days: total,
      window: win.label,
    };
  } finally {
    lock.releaseLock();
  }
}

function validatePayload(payload) {
  var name = cleanString(payload.name, 100);
  if (!name) {
    return { ok: false, error: "Please enter your name." };
  }

  var channel = payload.channel === "whatsapp" || payload.channel === "email"
    ? payload.channel
    : "";
  if (!channel) {
    return { ok: false, error: "Please select a contact channel." };
  }

  var rawContact = cleanString(payload.contact, 120);
  if (!rawContact) {
    return { ok: false, error: "Please enter your contact details." };
  }

  var normalizedContact = "";
  var contactKey = "";
  if (channel === "whatsapp") {
    var digits = rawContact.replace(/[\s().+-]/g, "");
    if (!/^\d{8,15}$/.test(digits)) {
      return { ok: false, error: "Enter a valid WhatsApp number (8 to 15 digits)." };
    }
    normalizedContact = digits.charAt(0) === "0" ? "62" + digits.slice(1) : digits;
    contactKey = normalizedContact;
  } else {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawContact)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    normalizedContact = rawContact;
    contactKey = rawContact.toLowerCase();
  }

  var company = cleanString(payload.company, 120);
  var interest = cleanString(payload.interest, 80);
  if (!ALLOWED_INTERESTS[interest]) {
    return { ok: false, error: "Invalid interest selection." };
  }

  var message = cleanString(payload.message, 1000);
  var preferredTime = payload.preferredTime === "morning" ||
    payload.preferredTime === "afternoon" ||
    payload.preferredTime === "any"
    ? payload.preferredTime
    : "";
  if (!preferredTime) {
    return { ok: false, error: "Invalid preferred time window." };
  }

  var preferredDay = cleanString(payload.preferredDay, 20) || "any";
  if (preferredDay !== "any") {
    var dayCheck = validateChosenDay(preferredDay, preferredTime);
    if (!dayCheck.ok) {
      return dayCheck;
    }
  }

  if (payload.consent !== true) {
    return { ok: false, error: "Consent is required before sending a request." };
  }

  return {
    ok: true,
    name: name,
    channel: channel,
    rawContact: rawContact,
    normalizedContact: normalizedContact,
    contactKey: contactKey,
    company: company,
    interest: interest,
    message: message,
    preferredDay: preferredDay,
    preferredTime: preferredTime,
    sourcePath: cleanString(payload.sourcePath, 200) || "/",
    submittedAt: cleanString(payload.submittedAt, 64) || new Date().toISOString(),
  };
}

function validateChosenDay(isoDate, preferredTime) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return { ok: false, error: "Invalid preferred day format." };
  }

  var parts = isoDate.split("-");
  var y = Number(parts[0]);
  var m = Number(parts[1]);
  var d = Number(parts[2]);
  var checkDate = new Date(Date.UTC(y, m - 1, d));

  if (
    checkDate.getUTCFullYear() !== y ||
    checkDate.getUTCMonth() + 1 !== m ||
    checkDate.getUTCDate() !== d
  ) {
    return { ok: false, error: "Please choose a valid calendar date." };
  }

  var dow = checkDate.getUTCDay();
  if (dow === 0 || dow === 6) {
    return { ok: false, error: "Weekends are unavailable. Please pick a weekday or Any day." };
  }

  var now = new Date();
  var todayStr = Utilities.formatDate(now, TIMEZONE, "yyyy-MM-dd");
  var todayUtc = new Date(todayStr + "T00:00:00Z");
  var diffDays = Math.round((checkDate.getTime() - todayUtc.getTime()) / 86400000);

  if (diffDays < 0) {
    return { ok: false, error: "That date has already passed. Please choose an upcoming day." };
  }
  if (diffDays > MAX_DAYS_AHEAD) {
    return { ok: false, error: "Please pick a day within the next 30 days." };
  }

  if (diffDays === 0) {
    var currentHourWib = Number(Utilities.formatDate(now, TIMEZONE, "H"));
    var win = WINDOWS[preferredTime];
    if (currentHourWib >= win.endNum) {
      return { ok: false, error: "That time window has already passed today. Please pick another day." };
    }
  }

  return { ok: true };
}

function resolveEventDates(preferredDay) {
  if (preferredDay !== "any") {
    return [preferredDay];
  }

  var todayStr = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd");
  var base = new Date(todayStr + "T00:00:00Z");
  var dates = [];

  for (var i = 1; dates.length < 3 && i <= 14; i++) {
    var next = new Date(base.getTime() + i * 86400000);
    var dow = next.getUTCDay();
    if (dow > 0 && dow < 6) {
      dates.push(formatUtcDate(next));
    }
  }
  return dates;
}

function formatUtcDate(d) {
  var y = d.getUTCFullYear();
  var m = String(d.getUTCMonth() + 1);
  var day = String(d.getUTCDate());
  if (m.length < 2) m = "0" + m;
  if (day.length < 2) day = "0" + day;
  return y + "-" + m + "-" + day;
}

function buildEventDescription(v, windowLabel, totalEvents) {
  var lines = [
    "Name: " + v.name,
    "Channel: " + (v.channel === "whatsapp" ? "WhatsApp" : "Email"),
    "Contact: " + v.rawContact + (v.channel === "whatsapp" ? " (wa.me/" + v.normalizedContact + ")" : ""),
    "Company: " + (v.company || "Not provided"),
    "Interested in: " + (v.interest || "Not specified"),
    "Message: " + (v.message || "None"),
    "",
    "Requested day: " + (v.preferredDay === "any" ? "As soon as possible (next 3 business days)" : v.preferredDay),
    "Requested time: " + windowLabel,
    "Consent: Agreed at " + v.submittedAt,
    "Source: " + v.sourcePath,
  ];

  if (totalEvents > 1) {
    lines.push("");
    lines.push("Action note: Please delete the remaining try events once this person has been reached.");
  }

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

// Run this once from the Apps Script editor to authorize Calendar/Mail permissions and test event creation.
function testRequest() {
  var nextBusinessDay = resolveEventDates("any")[0];
  var result = handleCallbackRequest({
    name: "Test Visitor",
    channel: "whatsapp",
    contact: "081234567890",
    company: "Test Company",
    interest: "AI Applications for Business",
    message: "Checking callback calendar integration.",
    preferredDay: nextBusinessDay,
    preferredTime: "morning",
    consent: true,
    timezone: TIMEZONE,
    sourcePath: "/",
    submittedAt: new Date().toISOString(),
    honeypot: "",
  });
  Logger.log(JSON.stringify(result));
}
