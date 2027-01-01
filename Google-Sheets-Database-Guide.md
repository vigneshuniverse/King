# Google Sheets Database Guide

Create A Brand-New Spreadsheet Under `founder.vigneshuniverse1@gmail.com`. Do Not Reuse An Old Spreadsheet. The Backend Initialisation Function Creates Or Adds These Three Tabs And Their Header Rows.

## 1. Products

| Column | Purpose |
|---|---|
| Id | Unique Product Identifier |
| CategoryId | Related Category ID |
| Name | Product Name |
| Description | Product Description |
| Price | Selling Price In INR |
| ImageUrl | Publicly Viewable Product Image URL |
| Active | TRUE To Show The Product; FALSE To Hide It |
| CreatedAt | Creation Timestamp |

## 2. Categories

| Column | Purpose |
|---|---|
| Id | Unique Category Identifier |
| Name | Category Name |
| SortOrder | Display Order |
| Active | TRUE To Display The Category |

## 3. AdminUsers

| Column | Purpose |
|---|---|
| Email | Approved Google Account Email |
| Active | TRUE To Allow Admin Access |
| Role | Owner Role Label |

The Initialisation Function Adds `founder.vigneshuniverse1@gmail.com` As The Sole Active Owner. Keep The Sheet Private. Do Not Add Enquiry, Visitor, Analytics Or Customer Message Tabs.

## Product Image Hosting

The Admin Dashboard Can Upload JPG, PNG Or WebP Images To A Dedicated Google Drive Folder. The Backend Enables Link-Based Viewing For Those Product Images So The Public Shopping Catalogue Can Display Them. Do Not Upload Private Or Sensitive Images.
