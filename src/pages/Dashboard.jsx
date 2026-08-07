import { useStore } from '../context/StoreContext';
import StatCard from '../components/StatCard';
import StockTable from '../components/StockTable';
import { formatCurrency } from '../utils/formatCurrency';
import { Smartphone, DollarSign, TrendingUp, Package } from 'lucide-react';

const Dashboard = () => {
  const { stock, sales } = useStore();

  const totalStock = stock.length;
  const totalStockValue = stock.reduce((sum, item) => sum + parseFloat(item.buyPrice), 0);
  const potentialProfit = stock.reduce((sum, item) => sum + (parseFloat(item.sellPrice) - parseFloat(item.buyPrice)), 0);
  
  const totalNetProfit = sales.reduce((sum, sale) => sum + parseFloat(sale.netProfit), 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Dashboard overview</h1>
      </div>
      
      <div className="grid-cards">
        <StatCard 
          title="Total Stock" 
          value={totalStock} 
          icon={Package}
        />
        <StatCard 
          title="Total Inventory Value" 
          value={formatCurrency(totalStockValue)} 
          icon={Smartphone}
        />
        <StatCard 
          title="Potential Profit" 
          value={formatCurrency(potentialProfit)} 
          icon={TrendingUp}
          trend={{ type: 'up', value: 'from current stock' }}
        />
        <StatCard 
          title="Net Profit (All Time)" 
          value={formatCurrency(totalNetProfit)} 
          icon={DollarSign}
        />
      </div>

      <h2 className="mt-4">Recent Sales Activity</h2>
      <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
        {sales.length === 0 ? (
          <p className="text-secondary text-center">No sales yet.</p>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Sold Item</th>
                  <th>Gross Value</th>
                  <th>Net Profit</th>
                </tr>
              </thead>
              <tbody>
                {sales.slice(0, 5).map(sale => (
                  <tr key={sale.id}>
                    <td>{new Date(sale.date).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${sale.type === 'trade-in' ? 'badge-secondary' : 'badge-primary'}`}>
                        {sale.type.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{sale.itemSold.brand}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{sale.itemSold.model}</div>
                    </td>
                    <td className="text-success">{formatCurrency(sale.grossProfit)}</td>
                    <td className="text-primary">{formatCurrency(sale.netProfit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
