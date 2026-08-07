import { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
  const [stock, setStock] = useState(() => {
    const saved = localStorage.getItem('store_stock');
    return saved ? JSON.parse(saved) : [];
  });

  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('store_sales');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('store_stock', JSON.stringify(stock));
  }, [stock]);

  useEffect(() => {
    localStorage.setItem('store_sales', JSON.stringify(sales));
  }, [sales]);

  const addStock = (item) => {
    const newItem = { ...item, id: Date.now().toString() };
    setStock((prev) => [...prev, newItem]);
  };

  const updateStock = (id, updatedItem) => {
    setStock((prev) => prev.map((item) => (item.id === id ? { ...updatedItem, id } : item)));
  };

  const deleteStock = (id) => {
    setStock((prev) => prev.filter((item) => item.id !== id));
  };

  const processSale = (stockId, actualSellPrice) => {
    const itemToSell = stock.find((item) => item.id === stockId);
    if (!itemToSell) return;

    const saleRecord = {
      id: Date.now().toString(),
      type: 'normal',
      itemSold: itemToSell,
      actualSellPrice: parseFloat(actualSellPrice),
      grossProfit: parseFloat(actualSellPrice),
      netProfit: parseFloat(actualSellPrice) - parseFloat(itemToSell.buyPrice),
      date: new Date().toISOString(),
    };

    setSales((prev) => [saleRecord, ...prev]);
    deleteStock(stockId);
  };

  const processTradeIn = (stockIdToSell, tradeInItem, cashReceived) => {
    const itemToSell = stock.find((item) => item.id === stockIdToSell);
    if (!itemToSell) return;

    const newStockItem = { ...tradeInItem, id: Date.now().toString() };
    
    // In trade-in, net profit is (Cash Received + Trade In Phone Value) - Buy Price of sold phone
    const totalValueReceived = parseFloat(cashReceived) + parseFloat(tradeInItem.buyPrice);
    
    const saleRecord = {
      id: Date.now().toString(),
      type: 'trade-in',
      itemSold: itemToSell,
      itemReceived: newStockItem,
      cashReceived: parseFloat(cashReceived),
      grossProfit: totalValueReceived,
      netProfit: totalValueReceived - parseFloat(itemToSell.buyPrice),
      date: new Date().toISOString(),
    };

    setSales((prev) => [saleRecord, ...prev]);
    setStock((prev) => [...prev.filter((item) => item.id !== stockIdToSell), newStockItem]);
  };

  return (
    <StoreContext.Provider
      value={{
        stock,
        sales,
        addStock,
        updateStock,
        deleteStock,
        processSale,
        processTradeIn,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
