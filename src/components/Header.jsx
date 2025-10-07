import React from 'react';
import { Package, Plus } from 'lucide-react';

export default function Header({ onAdd }){
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">CS</div>
        <div>
          <div style={{fontSize:18,fontWeight:800}}>ControlStock2025</div>
          <div className="small">Panel de control</div>
        </div>
      </div>
      <div style={{display:'flex',gap:10,alignItems:'center'}}>
        <button className="btn" title="Agregar" onClick={onAdd}><Plus style={{width:14,height:14}} /> Agregar</button>
        <div style={{width:10}} />
      </div>
    </header>
  );
}
