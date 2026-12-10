// ============================================================
// Google Apps Script — Dharmi Kapadia Lead Capture
// ============================================================
// SETUP:
// 1. Go to https://script.google.com → New Project
// 2. Paste this entire file into Code.gs
// 3. Click Run → doPost (it will ask for permissions, approve them)
// 4. Deploy → New Deployment → Web App
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Copy the web app URL and paste it into the SHEET_ENDPOINT
//    variable in the HTML page
// ============================================================

const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    let raw = e.postData.contents;
    if (e.parameter && e.parameter.payload) {
      raw = e.parameter.payload;
    }
    const data = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Phone',
        'Goal',
        'Score',
        'Result',
        'Risk Level',
        'Questions & Answers',
        'Test Answers',
        'Full Message'
      ]);
      sheet.getRange(1, 1, 1, 10).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const qaFormatted = formatAnswers(data.questionAnswers || {});
    const testFormatted = formatAnswers(data.testAnswers || {});

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.phone || '',
      data.goal || '',
      data.score || '',
      data.resultLabel || '',
      data.riskLevel || '',
      qaFormatted,
      testFormatted,
      data.message || ''
    ]);

    // Auto-resize columns on first few entries
    const lastRow = sheet.getLastRow();
    if (lastRow <= 5) {
      sheet.autoResizeColumns(1, 10);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function formatAnswers(obj) {
  if (!obj || typeof obj !== 'object') return '';
  return Object.entries(obj)
    .map(function(pair) { return pair[0] + ': ' + pair[1]; })
    .join('\n');
}

// Test function — run this manually to verify permissions work
function testSetup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Logger.log('Connected to: ' + ss.getName());
  Logger.log('Setup OK — deploy as Web App next.');
}
