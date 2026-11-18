/**
 * RSVP & Ucapan -> Google Sheets
 * 1. Buat Google Sheet baru, beri judul kolom di baris 1:
 *    waktu | nama | kehadiran | jumlah | ucapan
 * 2. Menu Extensions > Apps Script, hapus isinya, tempel kode ini, Save.
 * 3. Deploy > New deployment > Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Salin URL Web App, tempel ke CONFIG.rsvpEndpoint di index.html
 */
const SHEET = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

function doPost(e) {
  const p = e.parameter;
  const clean = s => String(s || '').slice(0, 500);
  SHEET.appendRow([new Date(), clean(p.nama), clean(p.kehadiran), clean(p.jumlah), clean(p.ucapan)]);
  return ContentService.createTextOutput('ok');
}

function doGet() {
  const rows = SHEET.getDataRange().getValues().slice(1);
  const data = rows.map(r => ({ waktu: r[0], nama: r[1], kehadiran: r[2], jumlah: r[3], ucapan: r[4] }));
  return ContentService.createTextOutput(JSON.stringify(data.slice(-100)))
    .setMimeType(ContentService.MimeType.JSON);
}
