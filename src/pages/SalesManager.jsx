import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import StockTable from '../components/StockTable';
import { X, DollarSign } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const SalesManager = () => {
  const { stock, processSale } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actualSellPrice, setActualSellPrice] = useState('');

  const openModal = (item) => {
    setSelectedItem(item);
    setActualSellPrice(item.sellPrice);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const handleSell = (e) => {
    e.preventDefault();
    if (selectedItem && actualSellPrice) {
      processSale(selectedItem.id, actualSellPrice);
      closeModal();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Sales Management</h1>
      </div>
      
      <p className="text-secondary mb-4">Select a phone from stock to process a normal sale.</p>

      <StockTable 
        data={stock} 
        onSell={openModal} 
      />

      {isModalOpen && selectedItem && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Process Sale</h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={24} />
              </button>
            </div>
            
            <div className="glass mb-4" style={{ padding: '1rem', borderRadius: '0.5rem' }}>
              <h3>{selectedItem.brand} - {selectedItem.model}</h3>
              <p className="text-secondary mb-2">{selectedItem.specs}</p>
              <div className="flex justify-between mt-2">
                <span className="text-danger">Buy: {formatCurrency(selectedItem.buyPrice)}</span>
                <span className="text-success">Target Sell: {formatCurrency(selectedItem.sellPrice)}</span>
              </div>
            </div>

            <form onSubmit={handleSell}>
              <div className="input-group">
                <label>Actual Selling Price (IDR)</label>
                <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                  <DollarSign size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--text-secondary)' }} />
                  <input 
                    type="number" 
                    className="input-control" 
                    style={{ paddingLeft: '2.5rem', width: '100%' }}
                    value={actualSellPrice}
                    onChange={(e) => setActualSellPrice(e.target.value)}
                    required 
                    min="0"
                  />
                </div>
              </div>
              
              <div className="glass mt-4 mb-4" style={{ padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid var(--primary)' }}>
                <div className="flex justify-between">
                  <span>Gross (Revenue):</span>
                  <span className="text-success font-bold">{formatCurrency(actualSellPrice || 0)}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span>Net Profit:</span>
                  <span className="text-primary font-bold">{formatCurrency((actualSellPrice || 0) - selectedItem.buyPrice)}</span>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-success">Complete Sale</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesManager;
