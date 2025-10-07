import React from 'react';

export default function ScannerModal({ onClose }){
  return (
    <div style={{position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(2,6,23,0.6)'}}>
      <div className="card" style={{width:420,textAlign:'center'}}>
        <h3>Escanear Código</h3>
        <p className="small">Integración de cámara no incluida en este paquete. Puedes añadir una librería como html5-qrcode o QuaggaJS.</p>
        <div style={{marginTop:12,display:'flex',gap:8,justifyContent:'center'}}><button className="btn" onClick={onClose}>Cerrar</button></div>
      </div>
    </div>
  );
}
