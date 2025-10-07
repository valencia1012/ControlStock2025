import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import SideMenu from './components/SideMenu';
import Dashboard from './components/Dashboard';
import ProductsTable from './components/ProductsTable';
import AlertsPanel from './components/AlertsPanel';
import MovementsTable from './components/MovementsTable';
import AddProductModal from './components/AddProductModal';
import ScannerModal from './components/ScannerModal';
import ConsultView from './components/ConsultView';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App(){
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('ALMACEN');

  const [movementLog, setMovementLog] = useState(() => JSON.parse(localStorage.getItem('movementLog')) || []);
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('products')) || [
    { id: 1, code: '10000179', name: 'Pilsen Callao Lata 473 6X1 ANIVERSARIO', category: 'Cervezas', stock: 45, minStock: 20, price: 18.50, supplier: 'Backus', codLovis:'10000179', codSap:'21543' },
    { id: 2, code: '10000177', name: 'Cristal lata 473 COPA AMERICA', category: 'Cervezas', stock: 8, minStock: 15, price: 17.20, supplier: 'Backus', codLovis:'10000177', codSap:'10000177' },
    { id: 3, code: '500028100316', name: 'WHISKEY OLD PAR 12 AÑOS 750ML', category: 'Licores', stock: 5, minStock: 10, price: 145.90, supplier: 'Diageo', codLovis:'12000041', codSap:'16650' },
    { id: 4, code: '775821819595', name: 'VINO ROSE QUEIROLO 750ML', category: 'Vinos', stock: 3, minStock: 12, price: 32.50, supplier: 'Santiago Queirolo', codLovis:'12000049', codSap:'16508' },
  ]);

  useEffect(()=> {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('movementLog', JSON.stringify(movementLog));
  }, [products, movementLog]);

  const lowStockProducts = useMemo(()=> products.filter(p=> p.stock <= p.minStock), [products]);
  const filteredProducts = useMemo(()=> products.filter(p=>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.code.includes(searchTerm)
  ), [products, searchTerm]);
  const totalValue = useMemo(()=> products.reduce((s,p)=> s + (p.stock * p.price), 0), [products]);

  const addMovementLog = (m) => {
    const now = new Date();
    const movement = {
      id: movementLog.length + 1,
      fecha: now.toLocaleDateString('es-PE'),
      hora: now.toLocaleTimeString('es-PE'),
      codEan: m.codEan,
      codLovis: m.codLovis || '',
      codSap: m.codSap || '',
      descripcion: m.descripcion,
      conteo: m.conteo,
      und: m.und || m.conteo,
      lugar: m.lugar || currentLocation
    };
    setMovementLog([movement, ...movementLog]);
  };

  const handleAddProduct = (product) => {
    const newProduct = { ...product, id: products.length + 1 };
    setProducts([newProduct, ...products]);
    addMovementLog({
      codEan: newProduct.code,
      codLovis: newProduct.codLovis || '',
      codSap: newProduct.codSap || '',
      descripcion: newProduct.name,
      conteo: newProduct.stock,
      und: newProduct.stock,
      lugar: currentLocation
    });
    toast.success('Producto agregado y registrado');
  };

  return (
    <div className="container">
      <Header onAdd={() => setShowAddProduct(true)} />
      <div className="main-flex">
        <div className="side">
          <SideMenu activeTab={activeTab} setActiveTab={setActiveTab} alerts={lowStockProducts.length} />
        </div>
        <div style={{flex:1}}>
          {activeTab === 'dashboard' && <Dashboard products={products} totalValue={totalValue} lowStock={lowStockProducts.length} />}
          {activeTab === 'products' && <ProductsTable products={filteredProducts} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
          {activeTab === 'alerts' && <AlertsPanel lowStockProducts={lowStockProducts} />}
          {activeTab === 'movements' && <MovementsTable movementLog={movementLog} currentLocation={currentLocation} setCurrentLocation={setCurrentLocation} />}
          {activeTab === 'consult' && <ConsultView movementLog={movementLog} setMovementLog={setMovementLog} />}
        </div>
      </div>

      {showAddProduct && <AddProductModal onClose={() => setShowAddProduct(false)} onSave={handleAddProduct} />}
      {showScanner && <ScannerModal onClose={() => setShowScanner(false)} />}

      <ToastContainer position="bottom-right" />
    </div>
  );
}
