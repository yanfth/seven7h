import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import StockTable from '../components/StockTable';
import { X, ArrowRightLeft } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

const TradeInManager = () => {
  const { stock, processTradeIn } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [tradeInForm, setTradeInForm] = useState({
    brand: '',
    model: '',
    specs: '',
    buyPrice: '', // This acts as the agreed value of the customer's phone
    sellPrice: '' // The expected selling price when we put it in our stock
  });
  const [cashReceived, setCashReceived] = useState('');

  const openModal = (item) => {
    setSelectedItem(item);
    setTradeInForm({ brand: '', model: '', specs: '', buyPrice: '', sellPrice: '' });
    setCashReceived('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const handleTradeIn = (e) => {
    e.preventDefault();
    if (selectedItem && cashReceived && tradeInForm.brand) {
      processTradeIn(selectedItem.id, tradeInForm, cashReceived);
      closeModal();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Trade-In (Tukar Tambah)</h1>
      </div>
      
      <p className="text-secondary mb-4">Select the phone from your stock that the customer wants to buy.</p>

      <StockTable 
        data={stock} 
        onTradeIn={openModal} 
      />

      {isModalOpen && selectedItem && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2 className="flex items-center gap-2">
                <ArrowRightLeft size={24} className="text-primary" />
                Process Trade-In
              </h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={24} />
              </button>
            </div>
            
            <div className="glass mb-4" style={{ padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid var(--primary)' }}>
              <h4>Customer is buying:</h4>
              <div style={{ fontWeight: 600 }}>{selectedItem.brand} - {selectedItem.model}</div>
              <div className="text-success mt-1">Price: {formatCurrency(selectedItem.sellPrice)}</div>
            </div>

            <form onSubmit={handleTradeIn}>
              <h4>Customer is trading in (Incoming Phone):</h4>
              <div className="flex gap-4 mt-2">
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Brand</label>
                  <input type="text" className="input-control" required value={tradeInForm.brand} onChange={e => setTradeInForm({...tradeInForm, brand: e.target.value})} placeholder="e.g. Apple" />
                </div>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Model</label>
                  <input type="text" className="input-control" required value={tradeInForm.model} onChange={e => setTradeInForm({...tradeInForm, model: e.target.value})} placeholder="e.g. iPhone 12" />
                </div>
              </div>
              
              <div className="input-group">
                <label>Specifications</label>
                <input type="text" className="input-control" required value={tradeInForm.specs} onChange={e => setTradeInForm({...tradeInForm, specs: e.target.value})} />
              </div>

              <div className="flex gap-4">
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Agreed Trade-in Value (IDR)</label>
                  <input type="number" className="input-control" required value={tradeInForm.buyPrice} onChange={e => setTradeInForm({...tradeInForm, buyPrice: e.target.value})} min="0" />
                </div>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Future Sell Price (IDR)</label>
                  <input type="number" className="input-control" required value={tradeInForm.sellPrice} onChange={e => setTradeInForm({...tradeInForm, sellPrice: e.target.value})} min="0" />
                </div>
              </div>

              <div className="input-group mt-4">
                <label>Cash Received from Customer (IDR) <span className="text-secondary">(Sisa Uang)</span></label>
                <input type="number" className="input-control" required value={cashReceived} onChange={e => setCashReceived(e.target.value)} min="0" />
              </div>

              <div className="glass mt-4 mb-4" style={{ padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid var(--secondary)' }}>
                <div className="flex justify-between">
                  <span>Total Value Received (Cash + Phone):</span>
                  <span className="text-success font-bold">
                    {formatCurrency((parseFloat(cashReceived) || 0) + (parseFloat(tradeInForm.buyPrice) || 0))}
                  </span>
                </div>
                <div className="flex justify-between mt-2">
                  <span>Net Profit on this transaction:</span>
                  <span className="text-primary font-bold">
                    {formatCurrency(((parseFloat(cashReceived) || 0) + (parseFloat(tradeInForm.buyPrice) || 0)) - selectedItem.buyPrice)}
                  </span>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">Complete Trade-In</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TradeInManager;
