# ControlStock2025

Versión final (moderno) con vista de consulta y conexión a tu Google Sheets.

## Quick start

1. Reemplaza `src/api/sheetsApi.js` si deseas modificar el endpoint.
2. Ejecuta:
```
npm install
npm start
```
Abre http://localhost:3000

## Nota sobre la vista "Sincronizar desde Sheets"
Tu Apps Script actual solo implementa `doPost` para recibir movimientos. Para que la función "Sincronizar desde Sheets" funcione automáticamente, tu Apps Script necesita exponer un `doGet` que devuelva los registros en JSON. Si quieres, puedo mostrarte el `doGet` para agregar al Apps Script.

Tu endpoint configurado (ya incluido): 
https://script.google.com/macros/s/AKfycbx2twiDSYv9fVF5S1NaRqYH7BKwnthGiL-sN-xk2Cpz6qC8QzexV0e5qpn0hqr5py_y3w/exec
