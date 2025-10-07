import React from 'react';
import * as XLSX from 'xlsx';

export default function MovementsTable({ movementLog, currentLocation, setCurrentLocation }){
  const exportToExcel = (data) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Movimientos');
    XLSX.writeFile(wb, 'movimientos.xlsx');
  };

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <h2 style={{margin:0}}>Registro de Movimientos</h2>
        <div style={{display:'flex',gap:8}}>
          <select value={currentLocation} onChange={(e)=> setCurrentLocation(e.target.value)} className="input">
            <option>ALMACEN</option>
            <option>SALA</option>
            <option>MIRAFLORES SALA</option>
            <option>MIRAFLORES ALMACEN</option>
          </select>
          <button className="btn btn-primary" onClick={()=> exportToExcel(movementLog)}>Exportar Excel</button>
        </div>
      </div>

      <div className="card">
        {movementLog.length === 0 ? <div className="center small">No hay movimientos registrados</div> : (
          <table className="table">
            <thead><tr><th>Fecha</th><th>Lugar</th><th>Cod EAN</th><th>Descripción</th><th>Conteo</th><th>UND</th><th>Hora</th></tr></thead>
            <tbody>{movementLog.map(m=>(<tr key={m.id}><td>{m.fecha}</td><td>{m.lugar}</td><td>{m.codEan}</td><td>{m.descripcion}</td><td className="center">{m.conteo}</td><td className="center">{m.und}</td><td>{m.hora}</td></tr>))}</tbody>
          </table>
        )}
      </div>
    </div>
  );
}
