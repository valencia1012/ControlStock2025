const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbx2twiDSYv9fVF5S1NaRqYH7BKwnthGiL-sN-xk2Cpz6qC8QzexV0e5qpn0hqr5py_y3w/exec";

export async function sendToGoogleSheets({
  codEan,
  codLovis,
  codSap,
  descripcion,
  conteo,
  und,
  lugar,
}) {
  try {
    const response = await fetch(SHEETS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        codEan,
        codLovis,
        codSap,
        descripcion,
        conteo,
        und,
        lugar,
      }),
    });

    const result = await response.json();
    console.log("📤 Datos enviados a Sheets:", result);
    return result;
  } catch (error) {
    console.error("❌ Error enviando a Google Sheets:", error);
    return { result: "error", error: error.message };
  }
}

export async function fetchFromGoogleSheets() {
  try {
    const url = SHEETS_ENDPOINT + '?action=get';
    const res = await fetch(url, { method: 'GET' });
    const json = await res.json();
    return { ok: true, data: json };
  } catch (err) {
    console.error("fetchFromGoogleSheets error", err);
    return { ok: false, error: err.message };
  }
}
