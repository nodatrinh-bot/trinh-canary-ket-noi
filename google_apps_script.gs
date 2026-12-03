// Google Apps Script Web App - Thu thap thong tin ung vien F1 tu Landing Page 24/7 (khong can mo may chu/PC)
function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var data = JSON.parse(raw);

    var vnTime = Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm:ss");
    var phoneText = data.phone ? "'" + String(data.phone).trim() : "";

    sheet.appendRow([
      vnTime,
      data.name || "",
      phoneText,
      data.email || "",
      data.background || "",
      data.priority || "",
      data.readiness || "",
      data.source || "trinh-canary.vercel.app"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", service: "Trinh Canary F1 Lead Collector" }))
    .setMimeType(ContentService.MimeType.JSON);
}
