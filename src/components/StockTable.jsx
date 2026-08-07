import { formatCurrency } from '../utils/formatCurrency';

const StockTable = ({ data, onEdit, onDelete, onSell, onTradeIn }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass" style={{ padding: '2rem', textAlign: 'center', borderRadius: '1rem' }}>
        <p className="text-secondary">No stock available. Add some smartphones!</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="custom-table">
        <thead>
          <tr>
            <th>Brand & Model</th>
            <th>Specs</th>
            <th>Buy Price</th>
            <th>Sell Price</th>
            <th>Est. Profit</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>
                <div style={{ fontWeight: 600 }}>{item.brand}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.model}</div>
              </td>
              <td style={{ fontSize: '0.875rem' }}>{item.specs}</td>
              <td className="text-danger">{formatCurrency(item.buyPrice)}</td>
              <td className="text-success">{formatCurrency(item.sellPrice)}</td>
              <td className="text-primary">{formatCurrency(item.sellPrice - item.buyPrice)}</td>
              <td>
                <div className="flex gap-2">
                  {onSell && (
                    <button className="btn btn-success" onClick={() => onSell(item)}>
                      Sell
                    </button>
                  )}
                  {onTradeIn && (
                    <button className="btn btn-primary" onClick={() => onTradeIn(item)}>
                      Trade
                    </button>
                  )}
                  {onEdit && (
                    <button className="btn btn-outline" onClick={() => onEdit(item)}>
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button className="btn btn-danger" onClick={() => onDelete(item.id)}>
                      Del
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockTable;
