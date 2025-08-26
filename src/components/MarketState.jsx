import React from 'react';

const MarketState = ({ marketState }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-2xl font-semibold mb-4 text-purple-300">Market State</h2>
      <div className="grid grid-cols-3 gap-4 text-center">
        {marketState.prices.map((price, idx) => {
          const colors = ['text-green-400', 'text-blue-400', 'text-purple-400'];
          return (
            <div key={idx}>
              <div className={`text-3xl font-bold ${colors[idx] || 'text-white'}`}>
                {(price * 100).toFixed(1)}%
              </div>
              <div className="text-gray-300">Outcome {String.fromCharCode(65 + idx)} Price</div>
            </div>
          );
        })}
        
        <div className="col-span-3 mt-4 text-center">
          <div className="text-xl font-semibold text-purple-400">
            Total Cost: ${marketState.summary.cost.toFixed(4)}
          </div>
          <div className="text-sm text-gray-400 mt-2 space-y-1">
            <div>Liquidity (b): {marketState.summary.liquidity.toFixed(2)}</div>
            <div>Fee: {marketState.summary.fee}%</div>
            <div>Total Trades: {marketState.summary.totalTrades}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketState;
