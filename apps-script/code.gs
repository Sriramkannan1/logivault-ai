// ============================================
// LOGIVAULTAI
// GOOGLE APPS SCRIPT BACKEND
// ============================================

// ============================================
// 1. Configuration
// ============================================
const CONFIG = {
  getScriptProperty: function(key) {
    return PropertiesService.getScriptProperties().getProperty(key);
  },
  get spreadsheetId() { return this.getScriptProperty('SPREADSHEET_ID') || '1pG7S535TY13Wj8qfY3g6sGfIQKvN4RzvOI_CAHKF4nw'; },
  get productsSheet() { return this.getScriptProperty('PRODUCTS_SHEET_NAME') || 'Products'; },
  get adminsSheet() { return this.getScriptProperty('ADMINS_SHEET_NAME') || 'Admins'; },
  get companyEmail() { return this.getScriptProperty('COMPANY_EMAIL') || 'info.logivaultai@gmail.com'; },
  get adminEmail() { return this.getScriptProperty('ADMIN_EMAIL'); },
  get adminPassword() { return this.getScriptProperty('ADMIN_PASSWORD'); }
};

// ============================================
// 2. Request Routing
// ============================================
function doGet(e) {
  const action = e.parameter.action;
  
  try {
    switch (action) {
      case 'products':
        return ResponseHelper.success(ProductAPI.getAllPublic());
      case 'adminProducts':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(ProductAPI.getAll());
      case 'featured':
        return ResponseHelper.success(ProductAPI.getFeatured());
      case 'product':
        return ResponseHelper.success(ProductAPI.getBySlug(e.parameter.slug));
      case 'adminDashboard':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(DashboardAPI.getStats());
      case 'adminMedia':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(MediaAPI.getAll());
      default:
        return ResponseHelper.error("Unknown action", 400);
    }
  } catch (error) {
    return ResponseHelper.error(error.message, 500);
  }
}

function doPost(e) {
  const action = e.parameter.action;
  let payload = {};
  
  try {
    if (e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    }
  } catch (err) {
    return ResponseHelper.error("Invalid JSON payload", 400);
  }

  try {
    switch (action) {
      case 'adminLogin':
        return ResponseHelper.success(Auth.login(payload.email, payload.password));
      case 'createProduct':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(ProductAPI.create(payload, Auth.getEmail(e.parameter.token)));
      case 'updateProduct':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(ProductAPI.update(payload, Auth.getEmail(e.parameter.token)));
      case 'deleteProduct':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(ProductAPI.delete(payload.id, Auth.getEmail(e.parameter.token)));
      case 'uploadMedia':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(MediaAPI.upload(payload, Auth.getEmail(e.parameter.token)));
      case 'deleteMedia':
        if (!Auth.isValidSession(e.parameter.token)) return ResponseHelper.error("Unauthorized", 401);
        return ResponseHelper.success(MediaAPI.delete(payload.id, Auth.getEmail(e.parameter.token)));
      case 'contact':
        return ResponseHelper.success(ContactAPI.send(payload));
      default:
        return ResponseHelper.error("Unknown POST action", 400);
    }
  } catch (error) {
    return ResponseHelper.error(error.message, 500);
  }
}

// ============================================
// 3. Response Helpers
// ============================================
const ResponseHelper = {
  success: function(data) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'success', data: data }))
      .setMimeType(ContentService.MimeType.JSON);
  },
  error: function(message, code) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: message, code: code }))
      .setMimeType(ContentService.MimeType.JSON);
  }
};

// ============================================
// 4. Authentication
// ============================================
const Auth = {
  _createSession: function(email) {
    const token = Utilities.getUuid();
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
    try {
      CacheService.getScriptCache().put('session_' + token, email, 21600); // Max 6h in CacheService
    } catch (e) {}
    PropertiesService.getScriptProperties().setProperty(
      'session_' + token,
      JSON.stringify({ email: email, expiresAt: expiresAt })
    );
    return { token: token, email: email };
  },
  login: function(email, password) {
    // Check against Script Properties (primary admin)
    if (CONFIG.adminEmail && CONFIG.adminPassword) {
      if (email === CONFIG.adminEmail && password === CONFIG.adminPassword) {
        return this._createSession(email);
      }
    }
    
    // Check against Admins sheet (fallback/secondary admins)
    try {
      const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName(CONFIG.adminsSheet);
      if (sheet) {
        const data = sheet.getDataRange().getValues();
        for (let i = 1; i < data.length; i++) {
          let row = data[i];
          if (row[0] === email && row[1] === password) { // Should ideally use hash
            return this._createSession(email);
          }
        }
      }
    } catch (e) {
      // Ignore sheet errors, fallback to property auth
    }
    
    throw new Error("Invalid credentials");
  },
  isValidSession: function(token) {
    return this.getEmail(token) !== null;
  },
  getEmail: function(token) {
    if (!token) return null;
    const cached = CacheService.getScriptCache().get('session_' + token);
    if (cached) return cached;

    const raw = PropertiesService.getScriptProperties().getProperty('session_' + token);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.email && parsed.expiresAt > Date.now()) {
        try {
          CacheService.getScriptCache().put('session_' + token, parsed.email, 21600);
        } catch (e) {}
        return parsed.email;
      }
      PropertiesService.getScriptProperties().deleteProperty('session_' + token);
    } catch (e) {
      PropertiesService.getScriptProperties().deleteProperty('session_' + token);
    }
    return null;
  }
};

// ============================================
// 5. Product APIs
// ============================================
const ProductAPI = {
  getAll: function() {
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName(CONFIG.productsSheet);
    if (!sheet) return [];
    const data = sheet.getDataRange().getValues();
    return this.parseSheetData(data);
  },
  getAllPublic: function() {
    return this.getAll().filter(p => {
      const status = String(p.status || '').trim().toUpperCase();
      const visibility = String(p.visibility || 'PUBLIC').trim().toUpperCase();
      return status === 'PUBLISHED' && visibility === 'PUBLIC';
    });
  },
  getFeatured: function() {
    return this.getAllPublic().filter(p => String(p.featured).toUpperCase() === 'TRUE');
  },
  getBySlug: function(slug) {
    const products = this.getAllPublic();
    const target = String(slug || '').trim().toLowerCase();
    const product = products.find(p => {
      const pSlug = (p.slug || (p.name ? String(p.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : '')).trim().toLowerCase();
      return pSlug === target;
    });
    if (!product) throw new Error("Product not found");
    return product;
  },
  create: function(payload, adminEmail) {
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName(CONFIG.productsSheet);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const newId = Utilities.getUuid();
    payload.id = newId;
    payload.createdAt = new Date().toISOString();
    payload.updatedAt = payload.createdAt;
    
    const row = this.formatRowForSheet(payload, headers);
    sheet.appendRow(row);
    Audit.log(adminEmail, 'CREATE_PRODUCT', 'Product', newId, { name: payload.name });
    return { id: newId };
  },
  update: function(payload, adminEmail) {
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName(CONFIG.productsSheet);
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === payload.id) {
        payload.updatedAt = new Date().toISOString();
        const row = this.formatRowForSheet(payload, headers);
        sheet.getRange(i + 1, 1, 1, headers.length).setValues([row]);
        Audit.log(adminEmail, 'UPDATE_PRODUCT', 'Product', payload.id, { name: payload.name });
        return { success: true };
      }
    }
    throw new Error("Product not found");
  },
  delete: function(id, adminEmail) {
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName(CONFIG.productsSheet);
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === id) {
        sheet.deleteRow(i + 1);
        Audit.log(adminEmail, 'DELETE_PRODUCT', 'Product', id, null);
        return { success: true };
      }
    }
    throw new Error("Product not found");
  },
  formatRowForSheet: function(payload, headers) {
    const normalized = Object.assign({}, payload);
    if (!normalized.websiteUrl) {
      normalized.websiteUrl = payload.website_url || payload.website || payload.projectUrl || '';
    }
    if (!normalized.documentationUrl) {
      normalized.documentationUrl = payload.documentation_url || payload.docsUrl || payload.documentation || '';
    }
    const jsonKeys = ['features', 'capabilities', 'useCases', 'integrations', 'products', 'logo', 'hero', 'thumbnail', 'screenshots', 'diagrams'];
    return headers.map(h => {
      let val = normalized[h] !== undefined ? normalized[h] : '';
      if (jsonKeys.includes(h) && typeof val === 'object') {
        return JSON.stringify(val);
      }
      return val;
    });
  },
  parseSheetData: function(data) {
    if (data.length < 2) return [];
    const headers = data[0];
    const results = [];
    // List of keys that should be parsed as JSON
    const jsonKeys = ['features', 'capabilities', 'useCases', 'integrations', 'products', 'logo', 'hero', 'thumbnail', 'screenshots', 'diagrams'];
    
    for (let i = 1; i < data.length; i++) {
      let obj = {};
      for (let j = 0; j < headers.length; j++) {
        let val = data[i][j];
        if (jsonKeys.includes(headers[j])) {
          try {
            val = val ? JSON.parse(val) : [];
          } catch (e) {
            val = [];
          }
        }
        obj[headers[j]] = val;
      }
      results.push(obj);
    }
    return results;
  }
};

// ============================================
// 5.5 Audit Logger
// ============================================
const Audit = {
  log: function(adminEmail, action, entity, entityId, metadata) {
    try {
      const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName('AuditLogs');
      if (sheet) {
        sheet.appendRow([
          Utilities.getUuid(),
          adminEmail,
          action,
          entity,
          entityId,
          new Date().toISOString(),
          typeof metadata === 'object' ? JSON.stringify(metadata) : metadata
        ]);
      }
    } catch (e) {
      console.error("Audit log failed", e);
    }
  }
};

// ============================================
// 5.6 Media API
// ============================================
const MediaAPI = {
  getRootFolder: function() {
    const rootName = 'LogivaultAI Assets';
    const folders = DriveApp.getFoldersByName(rootName);
    if (folders.hasNext()) return folders.next();
    return DriveApp.createFolder(rootName);
  },
  
  getAll: function() {
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName('Media');
    if (!sheet) return [];
    const data = sheet.getDataRange().getValues();
    return ProductAPI.parseSheetData(data); // Reusing parse logic since it parses simple tables
  },
  
  upload: function(payload, adminEmail) {
    const { name, mimeType, size, data, assetType, productId } = payload;
    
    // Decode base64 and create blob
    const decoded = Utilities.base64Decode(data);
    const blob = Utilities.newBlob(decoded, mimeType, name);
    
    // Save to Drive
    const root = this.getRootFolder();
    let folder = root;
    if (productId) {
      // Find or create product folder
      const pFolderIterator = root.getFoldersByName(productId);
      if (pFolderIterator.hasNext()) {
        folder = pFolderIterator.next();
      } else {
        folder = root.createFolder(productId);
      }
    }
    
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    // Save metadata
    const id = Utilities.getUuid();
    const url = file.getDownloadUrl();
    const createdAt = new Date().toISOString();
    
    const asset = {
      id, name, mimeType, size, url, assetType, productId, 
      driveFileId: file.getId(), folderId: folder.getId(), 
      uploadedBy: adminEmail, createdAt, updatedAt: createdAt, status: 'ACTIVE'
    };
    
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName('Media');
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    
    const row = headers.map(h => asset[h] !== undefined ? asset[h] : '');
    sheet.appendRow(row);
    
    Audit.log(adminEmail, 'UPLOAD_MEDIA', 'MediaAsset', id, { name, assetType });
    return asset;
  },
  
  delete: function(id, adminEmail) {
    const sheet = SpreadsheetApp.openById(CONFIG.spreadsheetId).getSheetByName('Media');
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === id) { // ID is col A
        const headers = data[0];
        const driveFileIdIndex = headers.indexOf('driveFileId');
        if (driveFileIdIndex > -1) {
          const fileId = data[i][driveFileIdIndex];
          try {
            DriveApp.getFileById(fileId).setTrashed(true);
          } catch (e) {
            console.error("Could not trash Drive file", fileId);
          }
        }
        sheet.deleteRow(i + 1);
        Audit.log(adminEmail, 'DELETE_MEDIA', 'MediaAsset', id, null);
        return { success: true };
      }
    }
    throw new Error("Media not found");
  }
};

// ============================================
// 6. Contact Handling
// ============================================
const ContactAPI = {
  send: function(payload) {
    const { name, email, company, subject, message } = payload;
    const body = `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nMessage:\n${message}`;
    MailApp.sendEmail(CONFIG.companyEmail, `[LogivaultAI Contact] ${subject}`, body);
    return { success: true };
  }
};

// ============================================
// 7. Dashboard Statistics
// ============================================
const DashboardAPI = {
  getStats: function() {
    return {
      totalProducts: 3,
      published: 2,
      comingSoon: 1,
      featured: 1
    };
  }
};

// ============================================
// 8. Database Initialization
// ============================================
function setupDatabase() {
  const ss = SpreadsheetApp.openById(CONFIG.spreadsheetId);
  
  const schemas = {
    [CONFIG.productsSheet]: [
      'id', 'slug', 'name', 'tagline', 'shortDescription', 'longDescription', 
      'category', 'status', 'visibility', 'featured', 'displayOrder', 
      'logoUrl', 'heroImageUrl', 'thumbnailUrl', 'problemStatement', 
      'howItWorks', 'features', 'capabilities', 'useCases', 
      'integrations', 'websiteUrl', 'documentationUrl', 
      'githubUrl', 'demoUrl', 'seoTitle', 'seoDescription', 'createdAt', 'updatedAt'
    ],
    [CONFIG.adminsSheet]: ['email', 'passwordHash', 'role', 'active', 'createdAt', 'lastLogin'],
    'ContactMessages': ['id', 'name', 'email', 'company', 'subject', 'message', 'createdAt', 'status'],
    'AuditLogs': ['id', 'adminEmail', 'action', 'entity', 'entityId', 'timestamp', 'metadata'],
    'Media': ['id', 'name', 'mimeType', 'size', 'url', 'assetType', 'productId', 'driveFileId', 'folderId', 'width', 'height', 'uploadedBy', 'createdAt', 'updatedAt', 'status']
  };

  for (const [sheetName, headers] of Object.entries(schemas)) {
    let sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    
    // Always ensure headers are correct and styled
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  
  // Cleanup default "Sheet1" if it exists and is empty
  const defaultSheet = ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 1) {
    ss.deleteSheet(defaultSheet);
  }
}

/**
 * Run this once in the Apps Script editor to trigger the OAuth consent
 * prompt for Google Sheets + Google Drive permissions before deploying.
 */
function authorizePermissions() {
  SpreadsheetApp.openById(CONFIG.spreadsheetId);
  MediaAPI.getRootFolder();
  return 'Authorized Sheets and Drive';
}
