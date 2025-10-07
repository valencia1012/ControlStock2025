import React from 'react';

export default function ProductsTable({ products, searchTerm, setSearchTerm }){
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <h2 style={{margin:0}}>Productos</h2>
        <input className="input" placeholder="Buscar..." value={searchTerm} onChange={(e)=> setSearchTerm(e.target.value)} style={{width:260}} />
      </div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Código</th><th>Producto</th><th>Stock</th><th>Precio</th><th>Proveedor</th></tr></thead>
          <tbody>
            {products.map(p=>(
              <tr key={p.id}><td>{p.code}</td><td>{p.name}</td><td><strong style={{color: p.stock <= p.minStock ? '#fb7185' : '#e6eef8'}}>{p.stock}</strong></td><td>S/ {Number(p.price).toFixed(2)}</td><td className="small">{p.supplier}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
