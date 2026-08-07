import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import StockTable from '../components/StockTable';
import { Plus, X } from 'lucide-react';

const StockManager = () => {
  const { stock, addStock, updateStock, deleteStock } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    specs: '',
    buyPrice: '',
    sellPrice: ''
  });

  const openModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setFormData(item);
    } else {
      setEditingId(null);
      setFormData({ brand: '', model: '', specs: '', buyPrice: '', sellPrice: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateStock(editingId, formData);
    } else {
      addStock(formData);
    }
    closeModal();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Stock Management</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={16} /> Add New Stock
        </button>
      </div>

      <StockTable 
        data={stock} 
        onEdit={openModal} 
        onDelete={deleteStock} 
      />

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Stock' : 'Add New Stock'}</h2>
              <button className="modal-close" onClick={closeModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Brand</label>
                <input 
                  type="text" 
                  className="input-control" 
                  value={formData.brand}
                  onChange={(e) => setFormData({...formData, brand: e.target.value})}
                  required 
                  placeholder="e.g. Samsung"
                />
              </div>
              <div className="input-group">
                <label>Model</label>
                <input 
                  type="text" 
                  className="input-control" 
                  value={formData.model}
                  onChange={(e) => setFormData({...formData, model: e.target.value})}
                  required 
                  placeholder="e.g. Galaxy S23 Ultra"
                />
              </div>
              <div className="input-group">
                <label>Specifications</label>
                <textarea 
                  className="input-control" 
                  value={formData.specs}
                  onChange={(e) => setFormData({...formData, specs: e.target.value})}
                  required 
                  placeholder="e.g. 12GB RAM, 256GB Storage"
                  rows="3"
                ></textarea>
              </div>
              <div className="flex gap-4">
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Buy Price (IDR)</label>
                  <input 
                    type="number" 
                    className="input-control" 
                    value={formData.buyPrice}
                    onChange={(e) => setFormData({...formData, buyPrice: e.target.value})}
                    required 
                    min="0"
                  />
                </div>
                <div className="input-group" style={{ flex: 1 }}>
                  <label>Sell Price (IDR)</label>
                  <input 
                    type="number" 
                    className="input-control" 
                    value={formData.buyPrice ? (formData.sellPrice || '') : formData.sellPrice}
                    onChange={(e) => setFormData({...formData, sellPrice: e.target.value})}
                    required 
                    min="0"
                  />
                </div>
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-success">Save Stock</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockManager;
