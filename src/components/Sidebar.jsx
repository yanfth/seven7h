import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Smartphone, DollarSign, RefreshCw } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <Smartphone className="logo-icon text-primary" size={32} />
        <h2>StockPro</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/stock" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Smartphone size={20} />
          <span>Stock</span>
        </NavLink>
        <NavLink to="/sales" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <DollarSign size={20} />
          <span>Sales</span>
        </NavLink>
        <NavLink to="/trade-in" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <RefreshCw size={20} />
          <span>Trade In</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
