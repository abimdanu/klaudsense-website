# Klaudsense Callback Apps Script Setup

This standalone Google Apps Script receives callback requests from the static Klaudsense
website (`src/lib/contact.ts`) and logs them as follow-up events on a dedicated Google
Calendar. Nothing in this folder is bundled into the Astro website.

## 1. Create a dedicated Google Calendar

1. Open [Google Calendar](https://calendar.google.com) on the account that will own the integration.
2. In the left sidebar next to **Other calendars**, click **+** and select **Create new calendar**.
3. Name it `Klaudsense Callbacks`, set the time zone to **(GMT+07:00) Western Indonesia Time (Jakarta)**, and click **Create calendar**.
4. Open the new calendar's **Settings and sharing**:
   - Under **Share with specific people or groups**, add only the Klaudsense team members who handle callbacks.
   - Scroll to **Integrate calendar** and copy the **Calendar ID** (looks like `abc123...@group.calendar.google.com`).

## 2. Create the Apps Script project

1. Open [Google Apps Script](https://script.google.com) and click **New project**.
2. Name the project `Klaudsense Callback Handler`.
3. In **Project Settings** (gear icon on the left), check **Show "appsscript.json" manifest file in editor**.
4. Replace the contents of `appsscript.json` with [appsscript.json](appsscript.json).
5. Replace the contents of `Code.gs` with [Code.gs](Code.gs).
6. At the top of `Code.gs`:
   - Set `CALENDAR_ID` to the Calendar ID you copied in step 1.
   - Optionally set `NOTIFY_EMAIL` to an internal inbox address if you also want email backups.

## 3. Authorize and test in the editor

1. Save the project (`Ctrl+S` / `Cmd+S`).
2. In the top toolbar function dropdown, select **`testRequest`** and click **Run**.
3. Google will ask you to review and allow Calendar (and Mail, if `NOTIFY_EMAIL` is set) permissions. Accept the prompt.
4. Check the Execution Log for `{"ok":true,"days":1,"window":"Morning (09:00-12:00 WIB)"}` and verify the test event appears on your `Klaudsense Callbacks` calendar (delete the test event afterward).

## 4. Deploy as a Web App

1. Click **Deploy** > **New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Configure:
   - **Description:** `Initial callback handler`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` (so unauthenticated website visitors can POST without a Google login)
4. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Set that `/exec` URL as `PUBLIC_CONTACT_ENDPOINT` in your hosting environment variables (Cloudflare Pages / Netlify) or `.env` for local testing, then rebuild/redeploy the Astro site.

## 5. Important operational notes

- **Editing later requires a new deployment version:** Saving `Code.gs` alone does not update the live `/exec` endpoint. After any code change, click **Deploy** > **Manage deployments**, edit the active deployment, change **Version** to **New version**, and click **Deploy**.
- **Google Workspace Admin restriction:** If the deploying account is inside a Google Workspace domain and **"Anyone"** is missing or blocked under *Who has access*, your Workspace Admin must allow users to publish Apps Script web apps publicly (or host this script on an authorized Workspace service account).
- **Public holidays:** The script automatically skips Saturdays and Sundays (Asia/Jakarta), and blocks past dates and dates more than 30 days ahead. Indonesian national public holidays are not handled automatically and are treated as regular weekdays.
