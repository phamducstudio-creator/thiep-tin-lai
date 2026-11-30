/**
 * Kho lời chúc + xác nhận tham dự cho thiệp cưới online Phạm Đức Studio.
 * Gắn vào 1 Google Sheet (Extensions → Apps Script), Deploy → Web app:
 *   Execute as: Me · Who has access: Anyone.
 * Mỗi thiệp gửi kèm mã ma (ví dụ "tin-lai"), dữ liệu các thiệp nằm chung 2 trang tính.
 */
const SH_WISH = 'LoiChuc', SH_RSVP = 'XacNhan';

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(s, n) { return String(s || '').replace(/[<>]/g, '').trim().slice(0, n); }

function doGet(e) {
  const p = e.parameter || {}, c = clean_(p.ma, 40);
  if (p.action === 'loichuc' && c) {
    const sh = sheet_(SH_WISH, ['Thời gian', 'Thiệp', 'Tên', 'Lời chúc', 'Ẩn']);
    const rows = sh.getDataRange().getValues().slice(1)
      .filter(r => r[1] === c && !r[4])
      .map(r => ({ t: r[0], ten: r[2], loi: r[3] }))
      .reverse().slice(0, 200);
    return out_({ ok: true, action: 'loichuc', loichuc: rows });
  }
  return out_({ ok: true, action: 'ping' });
}

function doPost(e) {
  const p = e.parameter || {}, c = clean_(p.ma, 40);
  if (!c) return out_({ ok: false });
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (p.action === 'wish') {
      const loi = clean_(p.loi, 1000); if (!loi) return out_({ ok: false });
      sheet_(SH_WISH, ['Thời gian', 'Thiệp', 'Tên', 'Lời chúc', 'Ẩn'])
        .appendRow([new Date(), c, clean_(p.ten, 60) || 'Khách mời', loi, '']);
      return out_({ ok: true });
    }
    if (p.action === 'rsvp') {
      const ten = clean_(p.ten, 60); if (!ten) return out_({ ok: false });
      sheet_(SH_RSVP, ['Thời gian', 'Thiệp', 'Tên', 'Tham dự', 'Số người', 'Lời nhắn'])
        .appendRow([new Date(), c, ten, p.thamdu === 'Co' ? 'Có' : 'Không', Number(p.songuoi) || 0, clean_(p.loinhan, 300)]);
      return out_({ ok: true });
    }
    return out_({ ok: false });
  } finally { lock.releaseLock(); }
}
