# GitHub Pages Deployment Guide

## 1. Prepare The Repository

1. Sign In To GitHub And Open The `King` Repository.
2. Download A Backup Of The Existing Repository Before Replacing Files.
3. Extract This ZIP On Your Computer.
4. Upload The Contents Of The `Final-main` Project Folder To The Repository Root. Do Not Upload The Outer ZIP Folder Itself.
5. Keep `.nojekyll` If You Already Use It; Otherwise Create An Empty `.nojekyll` File.

## 2. Configure The Website

1. Open `Assets/Js/Config.js`.
2. Replace `PASTE_NEW_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` With The New Apps Script Web App URL.
3. Replace `PASTE_GOOGLE_OAUTH_WEB_CLIENT_ID_HERE` With The Google OAuth Web Client ID.
4. Save And Commit The File. These Values Are Public Identifiers; Do Not Add Passwords Or Client Secrets.

## 3. Enable GitHub Pages

1. In The Repository, Open Settings → Pages.
2. Select Deploy From A Branch.
3. Select `main` And The Repository Root (`/`).
4. Save And Wait For GitHub Pages To Publish.
5. Open `https://vigneshuniverse1.github.io/King/` And Test Every Navigation Link.

## 4. Verify The Site

- Open The Homepage And Each Service Page On Desktop And Mobile.
- Check The Golden Lion Profile Image And Browser Favicon.
- Submit A Test Contact Form And Confirm WhatsApp Opens With A Prepared Message. Do Not Press Send Unless You Intend To Send The Test.
- Check Shopping After Backend Setup.
- Open `Admin.html` And Test Owner Sign-In.
- Check The Privacy Policy And All Email Links.

## 5. Troubleshooting

- A 404 Usually Means Files Were Uploaded Into An Extra Nested Folder. The Homepage `index.html` Must Be At The Repository Root.
- A Blank Shopping Catalogue Usually Means The Apps Script URL Is Missing, Not Deployed, Or Not Publicly Readable.
- Admin Sign-In Requires The Correct OAuth Client ID, Authorized JavaScript Origin And Active Owner Row In `AdminUsers`.
- If Browser Fetch Reports A Cross-Origin Error, Confirm The Apps Script Deployment Is A Web App, Use The `/exec` URL, And Test In A Current Browser. Do Not Disable Browser Security.

## 6. Deployment Disclaimer

This Guide Does Not Claim That GitHub Pages Or Google Apps Script Has Been Deployed. Verify The Live Site Yourself After Publishing.
