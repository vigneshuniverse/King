# Vignesh Universe 2027

A Static GitHub Pages Website With A Separate Google Apps Script Shopping Backend. Existing Service Pages, Page Copy, Navigation And Page Styles Are Preserved Unless A Requested Removal Or Replacement Applies.

## Project Contents

- Root HTML Files: Homepage, Service Pages, Shopping, Contact, Privacy Policy And Admin Dashboard.
- `Assets/Css/`: Shared And Page-Specific Styles.
- `Assets/Js/`: Website Interactions, Shopping, Admin And Public Configuration.
- `Assets/Images/`: Profile Branding, Icons And Website Images.
- `Google-Apps-Script/Code.gs`: Fresh Backend Source For A New Apps Script Project.
- Root-Level Markdown Files: Beginner Setup Guides.

## Important Configuration

Edit `Assets/Js/Config.js` And Add The New Apps Script Web App URL And Google OAuth Web Client ID. These Are Public Client Identifiers, Not Passwords Or Secret Keys. Never Put A Google Password, Private Key Or OAuth Client Secret In This Repository.

## Shopping Database

The New Spreadsheet Uses Exactly Three Tabs: `Products`, `Categories` And `AdminUsers`. It Does Not Store Website Enquiries Or Visitor Records.

## WhatsApp Enquiries

Contact And Service Forms Build A WhatsApp Message And Open WhatsApp. The Customer Must Review The Prepared Message And Press Send. The Website Does Not Send It Automatically And Does Not Store Enquiry Form Submissions In Google Sheets.

## Admin Security

The Admin Dashboard Uses Google Identity Services. The Apps Script Backend Verifies The ID Token, Its OAuth Audience, Verified Email, Owner Email And Active AdminUsers Allowlist Row Before Any Write. The Website Never Requests Or Stores A Gmail Password.

## Documentation

1. `Github-Pages-Deployment-Guide.md`
2. `Google-Apps-Script-Setup-Guide.md`
3. `Google-Sheets-Database-Guide.md`
4. `Admin-Login-Setup-Guide.md`
5. `Privacy-Policy.html`

## Owner Contact

- Founder: founder.vigneshuniverse1@gmail.com
- Digital Hub: vigneshdigitalhub@gmail.com
- Digital Service: vigneshdigitalservice@gmail.com
- Pixel Works: vigneshpixelworks@gmail.com
- Digital Marketing: vigneshdigitalmarketer@gmail.com
- Technologies: vigneshtechnologies@gmail.com
- Phone / WhatsApp: +91 7448357381

## Current Deployment Status

This ZIP Contains Source Code And Configuration Templates Only. Google Resources Have Not Been Created Or Deployed By This Project. Complete The Guides And Test The Deployment In Your Own Accounts.
