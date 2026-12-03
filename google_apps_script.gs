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

function doGet(e) {
  try {
    if (e && e.parameter && e.parameter.action === "list") {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var sheet = ss.getSheets()[0];
      var values = sheet.getDataRange().getValues();
      var rows = [];
      for (var i = 1; i < values.length; i++) {
        var r = values[i];
        if (!r[1] && !r[2]) continue;
        var rawPhone = String(r[2] || "").replace(/^'/, "").trim();
        var tStr = r[0] instanceof Date
          ? Utilities.formatDate(r[0], "GMT+7", "dd/MM/yyyy HH:mm")
          : String(r[0] || "");
        rows.push({
          time: tStr,
          name: String(r[1] || "").trim(),
          phone: rawPhone,
          email: String(r[3] || "").trim(),
          background: String(r[4] || "").trim(),
          priority: String(r[5] || "").trim(),
          readiness: String(r[6] || "").trim(),
          source: String(r[7] || "").trim()
        });
      }
      return ContentService
        .createTextOutput(JSON.stringify({ status: "ok", rows: rows }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", service: "Trinh Canary F1 Lead Collector" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
