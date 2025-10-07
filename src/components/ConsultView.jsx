import React, { useState } from 'react';
import { fetchFromGoogleSheets } from '../api/sheetsApi';

export default function ConsultView({ movementLog, setMovementLog }){
  const [loading, setLoading] = useState(false);
  const [remoteMsg, setRemoteMsg] = useState(null);

  const handleSync = async () => {
    setLoading(true);
    setRemoteMsg(null);
    const res = await fetchFromGoogleSheets();
    setLoading(false);
    if(res.ok) {
      if(Array.isArray(res.data)) {
        const mapped = res.data.map((r, idx)=> ({
          id: idx+1,
          fecha: r[0] || '',
          lugar: r[1] || '',
          codEan: r[2] || '',
          codLovis: r[3] || '',
          codSap: r[4] || '',
          descripcion: r[5] || '',
          conteo: r[6] || '',
          und: r[7] || '',
          hora: r[8] || ''
        }));
        setMovementLog(mapped);
        setRemoteMsg('Sincronización completada: ' + mapped.length + ' filas importadas');
      } else {
        setRemoteMsg('Respuesta inesperada del endpoint: ' + JSON.stringify(res.data));
      }
    } else {
      setRemoteMsg('Error sincronizando: ' + (res.error || 'sin detalles'));
    }
  };

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <h2 style={{margin:0}}>Consulta / Sincronizar</h2>
        <div style={{display:'flex',gap:8}}>
          <button className="btn btn-primary" onClick={handleSync} disabled={loading}>{loading ? 'Sincronizando...' : 'Sincronizar desde Sheets'}</button>
        </div>
      </div>

      {remoteMsg && <div className="card small" style={{marginBottom:12}}>{remoteMsg}</div>}

      <div className="card">
        <h3 className="small">Movimientos (local)</h3>
        {movementLog.length === 0 ? <div className="center small">No hay movimientos locales</div> : (
          <table className="table">
            <thead><tr><th>Fecha</th><th>Lugar</th><th>Cod EAN</th><th>Descripción</th><th>Conteo</th><th>Hora</th></tr></thead>
            <tbody>
              {movementLog.map(m=> <tr key={m.id}><td>{m.fecha}</td><td>{m.lugar}</td><td>{m.codEan}</td><td>{m.descripcion}</td><td>{m.conteo}</td><td>{m.hora}</td></tr>)}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
