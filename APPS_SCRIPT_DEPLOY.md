Google Apps Script — Web App for Contact Form

Purpose

- Receive POST requests from the contact form and append rows to your Google Sheet.

Sheet ID

- Your sheet ID: 1W_M0vj6gdGzPZ2LW6Ldj0EYm5Pny8XC5AUCuts88iuA
- Update sheet name in code if different (default uses "Sheet1").

Apps Script code

1. Open your Google Sheet.
2. Extensions → Apps Script.
3. Replace the default code with this:

```js
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.openById(
      "1W_M0vj6gdGzPZ2LW6Ldj0EYm5Pny8XC5AUCuts88iuA",
    ).getSheetByName("Sheet1");

    // Support JSON body and form-encoded submissions
    // Parse JSON only when the request is JSON; otherwise use URL-encoded form data.
    let payload = {};
    if (e.postData && e.postData.contents) {
      try {
        payload = JSON.parse(e.postData.contents || "{}");
      } catch (err) {
        payload = e.parameter || {};
      }
    } else {
      payload = e.parameter || {};
    }

    // If the form was sent as application/x-www-form-urlencoded, e.parameter contains the fields.

    sheet.appendRow([
      new Date(),
      payload.name || "",
      payload.phone || "",
      payload.email || "",
      payload.address || "",
      payload.message || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok" }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: err.message }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

Deploy as Web App

1. Click `Deploy` → `New deployment` in the Apps Script editor.
2. Select `Web app`.
3. For `Execute as` choose `Me`.
4. For `Who has access` choose `Anyone` (or `Anyone with the link`).
5. Click `Deploy` and copy the Web App URL.

Configure your site

- Open `src/app/contact/page.tsx`.
- Replace the placeholder `APPS_SCRIPT_URL` with the exact Web App URL shown in the deployment popup.
- If you created a new deployment, the URL changes. Use the latest `exec` URL from the deployment dialog.
- If you updated an existing deployment, the same `exec` URL stays valid.

Security notes

- Deploying the web app with `Anyone` allows public POSTs. Consider adding a simple secret key check in the payload if you want to reduce spam, e.g., send a `key` value and validate it in `doPost()`.

Example minimal secret check (add to code):

```js
const SECRET = "your-secret-here";
if (payload.key !== SECRET) {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "error", message: "unauthorized" }),
  ).setMimeType(ContentService.MimeType.JSON);
}
```

Testing

- After deploying, submit the contact form on your site. Check the Google Sheet — a new row should appear with the submitted values.

Troubleshooting

- If rows do not appear, open the Apps Script `Executions` log (left panel) to see errors.
- Ensure the Sheet ID and sheet name are correct.
- Ensure the Web App access is set to allow anonymous POSTs.

That's it — the form will append rows sequentially; if there are 102 rows, the next append becomes row 103.
