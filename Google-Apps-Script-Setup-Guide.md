# Google Apps Script Setup Guide

## 1. Use The New Owner Account

Sign In To Google As `founder.vigneshuniverse1@gmail.com`. Do Not Open Or Copy Any Old Apps Script Project.

## 2. Create A New Spreadsheet

1. Create A New Blank Google Spreadsheet.
2. Name It `Vignesh Universe 2027 Shopping Database`.
3. Copy Its Spreadsheet ID From The URL (The Text Between `/d/` And `/edit`).
4. Follow `Google-Sheets-Database-Guide.md` To Create The Three Required Tabs.

## 3. Create A New Apps Script Project

1. Visit `https://script.google.com/` While Signed In To The New Owner Account.
2. Create A New Standalone Project Named `Vignesh Universe 2027 Backend`.
3. Remove The Default Code And Paste `Google-Apps-Script/Code.gs`.
4. In `initialiseNewBackend()`, Replace The Spreadsheet ID And OAuth Client ID Placeholders.
5. Save The Project.

## 4. Create A Google OAuth Web Client

1. In Google Cloud Console, Create Or Select A Project You Control.
2. Configure The OAuth Consent Screen With Accurate App Information.
3. Create An OAuth Client ID Of Type Web Application.
4. Add Your Published GitHub Pages Origin (For Example `https://vigneshuniverse1.github.io`) To Authorized JavaScript Origins. Do Not Add A Path.
5. Copy The Client ID. Do Not Publish Any Client Secret.
6. Use The Same Client ID In `initialiseNewBackend()` And `Assets/Js/Config.js`.

## 5. Initialise And Authorise

1. In Apps Script, Select `initialiseNewBackend` And Click Run.
2. Review And Grant The Requested Spreadsheet And Drive Permissions.
3. Confirm The Execution Completes Successfully.
4. The Script Saves The Spreadsheet ID And OAuth Client ID In Script Properties.
5. Confirm The Spreadsheet Contains Only Products, Categories And AdminUsers.

## 6. Deploy As A Web App

1. Click Deploy → New Deployment → Web App.
2. Set Execute As: Me.
3. Set Who Has Access: Anyone (Required For Public Product Reads And Token-Verified API Requests).
4. Deploy And Copy The `/exec` URL.
5. Paste The URL Into `Assets/Js/Config.js`.
6. Test Public Product Read And Admin Operations. Every Write Must Require A Valid Google ID Token And Active Allowlist Entry.

## 7. Security Notes

- The Backend Checks The Token Signature/Claims Through Google's Token Info Endpoint, OAuth Audience, Verified Email, Exact Owner Email And Active `AdminUsers` Row.
- Keep The Owner Email In `AdminUsers`; Do Not Add Other Admins If The Owner Account Must Remain The Sole Administrator.
- Never Store A Gmail Password, OAuth Client Secret Or Private Key In Website Files.
- Revoke The Deployment If You Suspect Abuse. Review Google Account Security And Spreadsheet Sharing.
- Google Identity Tokens Are Short-Lived. The Dashboard Keeps The Token In Memory Only And Clears It On Logout.

## 8. Important Limitations

The Website ZIP Does Not Create Or Deploy Google Resources. Apps Script And Google Cloud Setup Must Be Completed Manually. Browser Cross-Origin Behaviour Can Vary; Test The Exact Published Deployment. If A CORS Error Occurs, Do Not Weaken Security Or Put Tokens In URL Query Strings—Use A Proper Same-Origin Proxy Or Revisit The API Hosting Design.
