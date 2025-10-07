import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ products, totalValue, lowStock }){
  const map = {};
  products.forEach(p => { map[p.category] = (map[p.category] || 0) + p.stock; });
  const data = Object.keys(map).map(k => ({ name:k, stock: map[k] }));

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <div className="grid-3" style={{marginTop:12}}>
        <div className="card center">
          <div className="small">Total Productos</div>
          <div style={{fontSize:24,fontWeight:800}}>{products.length}</div>
        </div>
        <div className="card center">
          <div className="small">Valor Total</div>
          <div style={{fontSize:24,fontWeight:800}}>S/ {totalValue.toFixed(2)}</div>
        </div>
        <div className="card center">
          <div className="small">Stock Bajo</div>
          <div style={{fontSize:24,fontWeight:800,color:'#fb7185'}}>{lowStock}</div>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3 className="small">Inventario por categoría</h3>
        <div style={{height:300}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="stock" /></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
