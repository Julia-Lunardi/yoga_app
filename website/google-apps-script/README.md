# Pilot signups → Google Sheet

The "Join the pilot" form on the website sends each signup to a small Google
Apps Script, which adds it as a row in a Google Sheet. Nothing else stores the
data.

## One-time setup

1. Create a new Google Sheet in the account that should own the signups
   (e.g. "Mat & Meet signups"). Share it with whoever needs to read it.
2. In the Sheet: **Extensions → Apps Script**. Delete what's in `Code.gs` and
   paste in the contents of [`signup.gs`](signup.gs). Save.
3. **Deploy → New deployment**. Click the gear next to "Select type" and choose
   **Web app**. Set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy** and allow access when Google asks. You may see "Google
   hasn't verified this app": that's expected for your own script. Choose
   **Advanced → Go to … (unsafe)** and allow it.
5. Copy the **Web app URL** (it ends in `/exec`) and paste it into
   `SIGNUP_URL` in [`../src/site.ts`](../src/site.ts). Commit and push; the
   site redeploys with the form switched on.

The first signup creates a `Signups` tab with a header row.

## Changing the script later

Edit it in the Apps Script editor, then **Deploy → Manage deployments → edit
(pencil) → Version: New version → Deploy**. This keeps the same URL, so the
website doesn't need to change. A *new deployment* would give a new URL.

Keep `signup.gs` in this folder in sync with what's deployed.

## Columns

Received · Name · Email · Joining because · Lives in · Message · Language · Page

"Page" is the website page the person signed up from (e.g. `/da/teachers`).
