# Admin Login Setup Guide

## 1. Configure Google Identity Services

1. Create A Web OAuth Client ID In Google Cloud Console.
2. Add The GitHub Pages Origin As An Authorized JavaScript Origin.
3. Use The Same Client ID In The Backend Initialisation Function And `Assets/Js/Config.js`.
4. Publish The GitHub Pages Website Over HTTPS.

## 2. Confirm The Owner Allowlist

The `AdminUsers` Tab Must Contain An Active Row For `founder.vigneshuniverse1@gmail.com`. The Backend Also Checks That Exact Owner Address In Server-Side Code. A Different Google Account Is Rejected Even If Someone Adds It To The Sheet.

## 3. Sign In

1. Open `https://vigneshuniverse1.github.io/King/Admin.html`.
2. Choose Google Sign-In.
3. Select The New Owner Account.
4. The Browser Sends The Google ID Token With Each Admin Request.
5. The Backend Verifies The Token And Allowlist Before Reading Admin Data Or Performing A Write.

## 4. Use The Dashboard

- Products: Add, Edit, Delete, Set Price, Set Image And Toggle Availability.
- Categories: Add, Change Active State And Delete.
- Logout: Clears The In-Memory ID Token And Hides The Dashboard.

## 5. Security Checklist

- Never Put A Gmail Password In Website JavaScript.
- Never Commit OAuth Client Secrets Or Private Keys.
- Keep The Spreadsheet Private.
- Use Only The New Owner Account.
- Review Apps Script Executions And Google Account Security Periodically.
- Do Not Share The Admin URL As A Substitute For Authentication; The Backend Must Validate Every Write.

If Google Sign-In Does Not Render, Check The OAuth Consent Configuration And Authorized Origin. If An API Call Fails, Check The Apps Script Deployment URL, Execution Logs And Browser Network Error.
