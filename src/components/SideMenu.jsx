import React from 'react';
import { BarChart3, Package, AlertTriangle, FileText, Search } from 'lucide-react';

export default function SideMenu({ activeTab, setActiveTab, alerts }){
  const items = [
    { id:'dashboard', label:'Dashboard', icon: BarChart3 },
    { id:'products', label:'Productos', icon: Package },
    { id:'alerts', label:'Alertas', icon: AlertTriangle },
    { id:'movements', label:'Movimientos', icon: FileText },
    { id:'consult', label:'Consulta', icon: Search },
  ];
  return (
    <div style={{display:'flex',flexDirection:'column',gap:10}}>
      {items.map(i=>{
        const Icon = i.icon;
        const active = activeTab === i.id;
        return (
          <button key={i.id} onClick={()=> setActiveTab(i.id)} className="btn" style={{textAlign:'left',padding:'10px 12px',background: active ? 'rgba(96,165,250,0.07)' : 'transparent', color: active ? '#7ec0ff' : 'inherit', borderRadius:8}}>
            <Icon style={{width:16,height:16,verticalAlign:'middle',marginRight:8}} /> {i.label}
            {i.id==='alerts' && alerts>0 && <span style={{float:'right',background:'rgba(251,113,133,0.12)',color:'#fb7185',padding:'4px 8px',borderRadius:999,fontWeight:700}}>{alerts}</span>}
          </button>
        );
      })}
    </div>
  );
}
