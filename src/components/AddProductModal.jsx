import React, { useState } from 'react';
import { sendToGoogleSheets } from '../api/sheetsApi';

export default function AddProductModal({ onClose, onSave }){
  const [form, setForm] = useState({ code:'', codLovis:'', codSap:'', name:'', category:'Otros', stock:0, minStock:10, price:0.0, supplier:'' });

  const submit = async () => {
    if(!form.code || !form.name) { alert('Completa los campos requeridos'); return; }
    onSave({...form, code:form.code, codLovis: form.codLovis, codSap: form.codSap});
    try {
      await sendToGoogleSheets({
        codEan: form.code,
        codLovis: form.codLovis,
        codSap: form.codSap,
        descripcion: form.name,
        conteo: Number(form.stock),
        und: Number(form.stock),
        lugar: "ALMACEN"
      });
    } catch (err) {
      console.error('error sending to sheets', err);
    }
    onClose();
  };

  return (
    <div style={{position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(2,6,23,0.6)'}}>
      <div className="card" style={{width:560}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <h3 style={{margin:0}}>Agregar Producto</h3>
          <button className="btn" onClick={onClose}>Cerrar</button>
        </div>

        <div style={{display:'grid',gap:8}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            <div>
              <label className="small">Código EAN</label>
              <input className="input" value={form.code} onChange={(e)=> setForm({...form, code:e.target.value})} />
            </div>
            <div>
              <label className="small">Código LOVIS</label>
              <input className="input" value={form.codLovis} onChange={(e)=> setForm({...form, codLovis:e.target.value})} />
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            <div>
              <label className="small">Código SAP</label>
              <input className="input" value={form.codSap} onChange={(e)=> setForm({...form, codSap:e.target.value})} />
            </div>
            <div>
              <label className="small">Proveedor</label>
              <input className="input" value={form.supplier} onChange={(e)=> setForm({...form, supplier:e.target.value})} />
            </div>
          </div>
          <label className="small">Nombre</label>
          <input className="input" value={form.name} onChange={(e)=> setForm({...form, name:e.target.value})} />
          <div className="grid-2">
            <div>
              <label className="small">Stock</label>
              <input className="input" type="number" value={form.stock} onChange={(e)=> setForm({...form, stock:Number(e.target.value)})} />
            </div>
            <div>
              <label className="small">Precio</label>
              <input className="input" type="number" step="0.01" value={form.price} onChange={(e)=> setForm({...form, price:Number(e.target.value)})} />
            </div>
          </div>
        </div>

        <div style={{display:'flex',gap:8,marginTop:12,justifyContent:'flex-end'}}>
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={submit}>Agregar</button>
        </div>
      </div>
    </div>
  );
}
