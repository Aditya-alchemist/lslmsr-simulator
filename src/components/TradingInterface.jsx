import React, { useState, useEffect } from 'react';

const TradingInterface = ({ onExecuteTrade, calculateTradeCost, marketState }) => {
  const [outcome, setOutcome] = useState(0);
  const [shares, setShares] = useState(1);
  const [cost, setCost] = useState(0);
  const [avgPrice, setAvgPrice] = useState(0);
  const [slippage, setSlippage] = useState(0);

  useEffect(() => {
    if (shares > 0) {
      try {
        const c = calculateTradeCost(outcome, shares);
        const prices = marketState.prices;
        const avgP = c / shares;
        const slip = ((avgP - prices[outcome]) / prices[outcome]) * 100;
        setCost(c);
        setAvgPrice(avgP);
        setSlippage(slip);
      } catch {
        setCost(0);
        setAvgPrice(0);
        setSlippage(0);
      }
    }
  }, [outcome, shares, marketState, calculateTradeCost]);

  const handleTrade = () => {
    if (shares <= 0) return;
    onExecuteTrade(outcome, shares);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-2xl font-semibold mb-4 text-purple-300">Trading Interface</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end mb-4">
        <div>
          <label className="block text-sm font-medium mb-2">Choose Outcome</label>
          <select 
            value={outcome} 
            onChange={e => setOutcome(Number(e.target.value))} 
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2"
          >
            {marketState.prices.map((_, idx) => (
              <option key={idx} value={idx}>
                Outcome {String.fromCharCode(65 + idx)}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Trade Quantity</label>
          <input 
            type="number"
            min="0.01"
            step="0.01"
            value={shares}
            onChange={e => setShares(Number(e.target.value))}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2"
          />
        </div>
        
        <div className="md:col-span-2">
          <button 
            onClick={handleTrade} 
            className="w-full bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg transition font-medium"
          >
            Execute Trade
          </button>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-4">
        <h3 className="font-semibold mb-2 text-gray-300">Trade Preview</h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Trade Cost:</span>
            <div className="font-mono text-yellow-400">${cost.toFixed(4)}</div>
          </div>
          <div>
            <span className="text-gray-400">Average Price:</span>
            <div className="font-mono text-blue-400">{(avgPrice * 100).toFixed(2)}%</div>
          </div>
          <div>
            <span className="text-gray-400">Slippage:</span>
            <div className="font-mono text-red-400">{slippage.toFixed(2)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingInterface;
