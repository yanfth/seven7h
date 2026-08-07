import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import StockManager from './pages/StockManager';
import SalesManager from './pages/SalesManager';
import TradeInManager from './pages/TradeInManager';

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stock" element={<StockManager />} />
          <Route path="/sales" element={<SalesManager />} />
          <Route path="/trade-in" element={<TradeInManager />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
