import React from 'react';

const TradeHistory = ({ tradeHistory }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-xl font-semibold mb-4 text-purple-300">Trade History</h3>
      
      {tradeHistory.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p>No trades executed yet.</p>
          <p className="text-sm mt-2">Execute some trades to see the history here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="text-left p-3 font-medium text-gray-300">Trade #</th>
                <th className="text-left p-3 font-medium text-gray-300">Outcome</th>
                <th className="text-left p-3 font-medium text-gray-300">Shares</th>
                <th className="text-left p-3 font-medium text-gray-300">Cost</th>
                <th className="text-left p-3 font-medium text-gray-300">Avg Price</th>
                <th className="text-left p-3 font-medium text-gray-300">Slippage</th>
              </tr>
            </thead>
            <tbody>
              {tradeHistory.slice(-10).reverse().map(trade => (
                <tr key={trade.id} className="border-b border-gray-700 hover:bg-gray-750">
                  <td className="p-3 font-mono">{trade.id}</td>
                  <td className="p-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      Outcome {String.fromCharCode(65 + trade.outcome)}
                    </span>
                  </td>
                  <td className="p-3 font-mono">{trade.shares.toFixed(2)}</td>
                  <td className="p-3 font-mono text-yellow-400">${trade.cost.toFixed(4)}</td>
                  <td className="p-3 font-mono text-blue-400">{(trade.avgPrice * 100).toFixed(2)}%</td>
                  <td className={`p-3 font-mono ${trade.slippage >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                    {trade.slippage >= 0 ? '+' : ''}{trade.slippage.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {tradeHistory.length > 10 && (
        <div className="mt-4 text-center text-sm text-gray-400">
          Showing last 10 trades ({tradeHistory.length} total)
        </div>
      )}
    </div>
  );
};

export default TradeHistory;
