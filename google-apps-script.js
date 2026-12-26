/**
 * Miraii India — Architectural Inquiry Google Apps Script Engine
 * Automatically creates headers, formats table styling, sets auto-column width,
 * and appends incoming contact form submissions.
 *
 * HOW TO SETUP:
 * 1. Open your Google Sheet (https://sheets.google.com).
 * 2. Click Extensions > Apps Script in the menu bar.
 * 3. Clear existing code and paste this code completely.
 * 4. Click Deploy > New deployment.
 * 5. Select type: Web app.
 * 6. Set "Execute as": Me.
 * 7. Set "Who has access": Anyone.
 * 8. Click Deploy, authorize permissions, and copy the Web App URL into your .env file!
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Check if table header row exists; if not, format and create styled table
    if (sheet.getLastRow() === 0) {
      setupTableHeaders(sheet);
    }

    // Parse payload sent from Express Server / Frontend
    var contents = e.postData.contents;
    var data = JSON.parse(contents);
    
    var timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
    var name = data.name || "N/A";
    var email = data.email || "N/A";
    var phone = data.phone || "Not Provided";
    var message = data.message || "N/A";
    var ipAddress = data.ip || "N/A";
    var userAgent = data.userAgent || "N/A";

    // Append new row
    sheet.appendRow([
      timestamp,
      name,
      email,
      phone,
      message,
      ipAddress,
      userAgent
    ]);

    var lastRow = sheet.getLastRow();

    // Style the newly inserted data row
    var rowRange = sheet.getRange(lastRow, 1, 1, 7);
    rowRange.setFontFamily("Consolas");
    rowRange.setFontSize(10);
    rowRange.setVerticalAlignment("middle");
    
    // Alternating row background for clean visual readability
    if (lastRow % 2 === 0) {
      rowRange.setBackground("#F8FAFC");
    } else {
      rowRange.setBackground("#FFFFFF");
    }

    // Auto-fit columns to prevent text clipping
    for (var col = 1; col <= 7; col++) {
      sheet.autoResizeColumn(col);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ 
        result: "success", 
        row: lastRow,
        message: "Inquiry recorded into Miraii India database." 
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ 
        result: "error", 
        error: err.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Creates professional table headers with Miraii brand colors
 */
function setupTableHeaders(sheet) {
  var headers = [
    "TIMESTAMP (IST)",
    "CLIENT / ARCHITECT NAME",
    "EMAIL ADDRESS",
    "PHONE NUMBER",
    "PROJECT SPECIFICATIONS / SCOPE",
    "IP ADDRESS",
    "USER AGENT / DEVICE"
  ];
  
  sheet.appendRow(headers);
  sheet.setRowHeight(1, 38);

  var headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontFamily("Trebuchet MS");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setBackground("#0F172A"); // Dark Slate / Brutalist Navy
  headerRange.setFontColor("#64B5F6"); // Miraii Blue Accent
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");

  // Freeze top header row
  sheet.setFrozenRows(1);
}

function doGet() {
  return ContentService.createTextOutput("✅ Miraii India Google Sheets Apps Script API Engine is ONLINE.");
}
