/**
 * Vignesh Universe 2027 - Fresh Shopping Backend
 * Create A NEW Apps Script Project And A NEW Spreadsheet Before Setup.
 * Authentication: Google Identity Services ID Token Verified Server-Side.
 * No Enquiry Data Or Visitor Data Is Collected Or Stored Here.
 */
const OWNER_EMAIL = 'founder.vigneshuniverse1@gmail.com';
const TAB_PRODUCTS = 'Products';
const TAB_CATEGORIES = 'Categories';
const TAB_ADMINS = 'AdminUsers';
const DRIVE_FOLDER = 'Vignesh-Universe-Product-Images-2027';

/** Run Once From The New Owner Account After Setting The Two Values Below. */
function initialiseNewBackend() {
  const spreadsheetId = 'PASTE_NEW_SPREADSHEET_ID_HERE';
  const oauthClientId = 'PASTE_GOOGLE_OAUTH_WEB_CLIENT_ID_HERE';
  if (spreadsheetId.indexOf('PASTE_') === 0 || oauthClientId.indexOf('PASTE_') === 0) {
    throw new Error('Edit initialiseNewBackend() And Add Your New Spreadsheet ID And OAuth Client ID First.');
  }
  const ss = SpreadsheetApp.openById(spreadsheetId);
  const schemas = {
    Products: ['Id','CategoryId','Name','Description','Price','ImageUrl','Active','CreatedAt'],
    Categories: ['Id','Name','SortOrder','Active'],
    AdminUsers: ['Email','Active','Role']
  };
  Object.keys(schemas).forEach(name => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(schemas[name]);
    sh.setFrozenRows(1);
  });
  // This Is A Brand-New Spreadsheet: Remove Only Empty Default Tabs.
  ss.getSheets().forEach(sh => {
    if (Object.prototype.hasOwnProperty.call(schemas, sh.getName())) return;
    if (sh.getLastRow() <= 1 && sh.getLastColumn() <= 1 && !sh.getRange(1,1).getValue()) ss.deleteSheet(sh);
    else throw new Error('Unexpected Non-Empty Tab: ' + sh.getName() + '. Use A Fresh Blank Spreadsheet.');
  });
  const admins = ss.getSheetByName(TAB_ADMINS);
  const rows = admins.getDataRange().getValues();
  if (!rows.slice(1).some(r => String(r[0]).toLowerCase() === OWNER_EMAIL)) {
    admins.appendRow([OWNER_EMAIL, true, 'owner']);
  }
  PropertiesService.getScriptProperties().setProperties({
    SPREADSHEET_ID: spreadsheetId,
    GOOGLE_OAUTH_CLIENT_ID: oauthClientId
  }, true);
  return 'Setup Complete. Spreadsheet And OAuth Client Are Saved In Script Properties.';
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : '';
  if (action === 'getProducts') return json_(getPublicProducts_());
  return json_({success:false,error:'Use The Shopping API Or Open The Admin Dashboard On GitHub Pages.'});
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const user = verifyAdmin_(data.idToken);
    if (!user) return json_({success:false,error:'Unauthorised. Sign In With The Approved Google Account.'});
    let result;
    switch (data.action) {
      case 'getAdminData': result = getPublicProducts_(); break;
      case 'addCategory': result = addCategory_(data); break;
      case 'updateCategory': result = updateCategory_(data); break;
      case 'deleteCategory': result = deleteCategory_(data); break;
      case 'addProduct': result = addProduct_(data); break;
      case 'updateProduct': result = updateProduct_(data); break;
      case 'deleteProduct': result = deleteProduct_(data); break;
      case 'uploadImage': result = uploadImage_(data); break;
      default: throw new Error('Unknown Admin Action.');
    }
    return json_(result);
  } catch (err) {
    return json_({success:false,error:String(err && err.message ? err.message : err)});
  }
}

function verifyAdmin_(idToken) {
  if (!idToken || idToken.length > 10000) return null;
  const clientId = PropertiesService.getScriptProperties().getProperty('GOOGLE_OAUTH_CLIENT_ID');
  if (!clientId) throw new Error('Backend Setup Is Incomplete: OAuth Client ID Missing.');
  const response = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken), {muteHttpExceptions:true});
  if (response.getResponseCode() !== 200) return null;
  const claims = JSON.parse(response.getContentText());
  const email = String(claims.email || '').toLowerCase();
  if (claims.aud !== clientId || claims.email_verified !== 'true' || email !== OWNER_EMAIL) return null;
  const sheet = spreadsheet_().getSheetByName(TAB_ADMINS);
  const values = sheet.getDataRange().getValues();
  const allowed = values.slice(1).some(r => String(r[0]).toLowerCase() === email && (r[1] === true || String(r[1]).toLowerCase() === 'true'));
  return allowed ? {email:email} : null;
}

function spreadsheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('Backend Setup Is Incomplete: Spreadsheet ID Missing.');
  return SpreadsheetApp.openById(id);
}
function json_(value) { return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON); }
function bool_(v) { return v === true || String(v).toLowerCase() === 'true'; }
function rows_(tab) { const v=spreadsheet_().getSheetByName(tab).getDataRange().getValues(); return v.slice(1); }
function getPublicProducts_() {
  const categories = rows_(TAB_CATEGORIES).filter(r=>r[0]).map(r=>({id:String(r[0]),name:String(r[1]||''),order:Number(r[2])||0,active:bool_(r[3])})).sort((a,b)=>a.order-b.order);
  const products = rows_(TAB_PRODUCTS).filter(r=>r[0]).map(r=>({id:String(r[0]),categoryId:String(r[1]||''),name:String(r[2]||''),description:String(r[3]||''),price:r[4]||'',imageUrl:String(r[5]||''),active:bool_(r[6]),created:r[7] ? String(r[7]) : ''}));
  return {success:true,categories:categories,products:products};
}
function addCategory_(d) { const n=String(d.name||'').trim(); if(!n) throw new Error('Category Name Is Required.'); const sh=spreadsheet_().getSheetByName(TAB_CATEGORIES); const id=Utilities.getUuid(); sh.appendRow([id,n,Number(d.order)||0,true]); return {success:true,id:id}; }
function updateCategory_(d) { return updateById_(TAB_CATEGORIES,d.id,{name:2,order:3,active:4},d); }
function deleteCategory_(d) { return deleteById_(TAB_CATEGORIES,d.id); }
function addProduct_(d) { if(!String(d.name||'').trim() || !d.categoryId) throw new Error('Product Name And Category Are Required.'); const id=Utilities.getUuid(); spreadsheet_().getSheetByName(TAB_PRODUCTS).appendRow([id,d.categoryId,String(d.name).trim(),String(d.description||''),d.price||'',String(d.imageUrl||''),true,new Date()]); return {success:true,id:id}; }
function updateProduct_(d) { return updateById_(TAB_PRODUCTS,d.id,{categoryId:2,name:3,description:4,price:5,imageUrl:6,active:7},d); }
function updateById_(tab,id,fields,data) { const sh=spreadsheet_().getSheetByName(tab); const v=sh.getDataRange().getValues(); for(let i=1;i<v.length;i++){if(String(v[i][0])===String(id)){Object.keys(fields).forEach(k=>{if(data[k]!==undefined) sh.getRange(i+1,fields[k]).setValue(k==='active'?!!data[k]:data[k]);});return {success:true};}} return {success:false,error:'Record Not Found.'}; }
function deleteById_(tab,id) { const sh=spreadsheet_().getSheetByName(tab); const v=sh.getDataRange().getValues(); for(let i=1;i<v.length;i++){if(String(v[i][0])===String(id)){sh.deleteRow(i+1);return {success:true};}} return {success:false,error:'Record Not Found.'}; }
function uploadImage_(d) { if(!d.base64 || String(d.base64).length>7000000) throw new Error('Image Missing Or Too Large.'); let b64=String(d.base64), type='image/jpeg'; const m=b64.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/); if(m){type=m[1];b64=b64.substring(m[0].length);} if(!/^image\/(jpeg|png|webp)$/.test(type)) throw new Error('Only JPG, PNG Or WebP Images Are Supported.'); const blob=Utilities.newBlob(Utilities.base64Decode(b64),type,String(d.filename||'product-image')); let folders=DriveApp.getFoldersByName(DRIVE_FOLDER); const folder=folders.hasNext()?folders.next():DriveApp.createFolder(DRIVE_FOLDER); const file=folder.createFile(blob); file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW); return {success:true,imageUrl:'https://drive.google.com/thumbnail?id='+file.getId()+'&sz=w1200'}; }
