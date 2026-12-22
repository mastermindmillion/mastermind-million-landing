/**
 * Recibe las solicitudes del formulario de Bastidores y las guarda en esta hoja.
 * Se pega en: Extensiones > Apps Script, dentro de la hoja de cálculo.
 * @OnlyCurrentDoc
 */
const SHEET_ID = 0; // gid de la pestaña de respuestas

// Mismo orden que los encabezados de la hoja, después de la fecha.
const FIELDS = ["nombre", "email", "whatsapp", "pais", "invitacion", "nivel_mentoria", "asistencia",
  "acompanante", "acompanante_nombre", "vende_online", "lanzamiento", "facturacion", "expectativa"];
const TOTAL_ACUERDOS = 7;
const HEADERS = ["Fecha y hora (CDMX)", "Nombre completo", "Correo electrónico", "WhatsApp", "País de residencia",
  "Invitado por", "Nivel Mentoría Império Digital", "Asistencia los tres días", "Acompañante", "Nombre del acompañante",
  "Vende en línea", "Lanzamiento", "Facturación mensual (USD)", "Qué le gustaría llevarse", "Acuerdos aceptados",
  "UTM source", "UTM medium", "UTM campaign", "ID de solicitud"];
const ID_COLUMN = HEADERS.length;

// Ejecuta esta función una vez: autoriza el script y crea los encabezados.
function prepararHoja() {
  const book = SpreadsheetApp.getActiveSpreadsheet(), sheet = getSheet();
  if (sheet.getLastRow() > 0) return; // ya hay contenido: no toca nada
  book.setSpreadsheetTimeZone("America/Mexico_City");
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight("bold").setBackground("#0a0a0a").setFontColor("#e8d9ae").setWrap(true).setVerticalAlignment("middle");
  sheet.getRange("A2:A").setNumberFormat("dd/mm/yyyy hh:mm");
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(2);
  sheet.setColumnWidths(1, HEADERS.length, 180);
}

function getSheet() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets().find(s => s.getSheetId() === SHEET_ID);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse(e.postData.contents);
    const a = data.answers || {}, utm = data.utm || {}, id = String(data.id || "");
    if (!id || !a.nombre || !a.email || !a.whatsapp) return reply(false);

    lock.waitLock(20000);
    prepararHoja();
    const sheet = getSheet();
    const last = sheet.getLastRow();

    // Un reintento de la misma solicitud no crea una fila duplicada.
    if (last > 1 && sheet.getRange(2, ID_COLUMN, last - 1, 1).getValues().some(r => r[0] === id)) return reply(true);

    const accepted = Array.isArray(a.acuerdos) ? a.acuerdos.length : 0;
    const row = [new Date()].concat(
      FIELDS.map(f => text(a[f])),
      text(accepted + " de " + TOTAL_ACUERDOS),
      [utm.source, utm.medium, utm.campaign, id].map(text));
    sheet.getRange(last + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

// El apóstrofo obliga a guardar como texto: evita que "+52..." o "=..." se lean como fórmula.
function text(v) {
  const s = String(v == null ? "" : v).slice(0, 3000);
  return s ? "'" + s : "";
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({persisted: ok})).setMimeType(ContentService.MimeType.JSON);
}
