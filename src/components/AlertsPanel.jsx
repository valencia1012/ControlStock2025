import React from 'react';

export default function AlertsPanel({ lowStockProducts }){
  return (
    <div>
      <h2>Alertas de Stock</h2>
      {lowStockProducts.length === 0 ? <div className="card center small">No hay alertas</div> : lowStockProducts.map(p=>(
        <div key={p.id} className="card" style={{borderLeft:'4px solid #fb7185', marginBottom:12}}><div style={{fontWeight:800}}>{p.name}</div><div className="small">Stock actual: {p.stock} - Mínimo: {p.minStock}</div></div>
      ))}
    </div>
  );
}
