import React, { useState } from 'react';
import { useLSLMSR } from '../hooks/useLSLMSR';
import ParameterControls from './ParameterControls';
import MarketState from './MarketState';
import TradingInterface from './TradingInterface';
import PriceChart from './PriceChart';
import SlippageChart from './SlippageChart';
import TradeHistory from './TradeHistory';
import { Download, Share, RotateCcw, BookOpen } from 'lucide-react';

const LSLMSRCalculator = () => {
  const {
    market,
    marketState,
    executeTrade,
    updateParameters,
    resetMarket,
    calculateTradeCost,
    calculateSlippageCurve
  } = useLSLMSR(50, 2);

  const [showFormulas, setShowFormulas] = useState(false);

  const handleExportData = () => {
    const data = market.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `lslmsr-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShareScenario = async () => {
    const summary = market.getSummary();
    const params = new URLSearchParams({
      b: summary.liquidity.toString(),
      shares: summary.shares.join(','),
      fee: summary.fee.toString()
    });
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert('Share URL copied to clipboard!');
    } catch (err) {
      prompt('Copy this URL to share:', shareUrl);
    }
  };

  const generateBotSummary = () => {
    const summary = market.getSummary();
    return `📊 LS-LMSR Market Summary:
🏦 Liquidity (b): ${summary.liquidity.toFixed(2)}
💰 Current Prices: ${summary.prices.map(p => `${(p*100).toFixed(1)}%`).join(' / ')}
📈 Total Trades: ${summary.totalTrades}
💵 Total Volume: $${summary.totalVolume.toFixed(4)}
⚡ Trading Fee: ${summary.fee}%`;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 shadow-lg">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-center text-white mb-2">
            LS-LMSR Market Simulator
          </h1>
          <p className="text-center text-purple-100">
            Interactive calculator for XO.Market prediction market dynamics
          </p>
          
          {/* Action Buttons */}
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <button
              onClick={() => setShowFormulas(!showFormulas)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
            >
              <BookOpen size={18} />
              {showFormulas ? 'Hide' : 'Show'} Formulas
            </button>
            
            <button
              onClick={resetMarket}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
            >
              <RotateCcw size={18} />
              Reset
            </button>
            
            <button
              onClick={handleExportData}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition"
            >
              <Download size={18} />
              Export
            </button>
            
            <button
              onClick={handleShareScenario}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition"
            >
              <Share size={18} />
              Share
            </button>
            
            <button
              onClick={() => alert(generateBotSummary())}
              className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg transition text-black"
            >
              Bot Summary
            </button>
          </div>
        </div>
      </header>

      {/* Mathematical Formulas Section */}
      {showFormulas && (
        <div className="container mx-auto px-6 py-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-2xl font-semibold mb-4 text-purple-300">
              LS-LMSR Mathematical Foundation
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="font-semibold mb-2 text-green-400">Cost Function</h3>
                <div className="bg-gray-900 p-4 rounded font-mono text-center">
                  C(q) = b × ln(∑ᵢ exp(qᵢ/b))
                </div>
                <p className="mt-2 text-gray-300">
                  Where <code className="bg-gray-700 px-1 rounded">q</code> is the share vector and 
                  <code className="bg-gray-700 px-1 rounded ml-1">b</code> is the liquidity parameter.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2 text-blue-400">Price Function</h3>
                <div className="bg-gray-900 p-4 rounded font-mono text-center">
                  pᵢ = exp(qᵢ/b) / ∑ⱼ exp(qⱼ/b)
                </div>
                <p className="mt-2 text-gray-300">
                  Probability-based pricing where all prices sum to 1.0.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2 text-yellow-400">Liquidity Scaling</h3>
                <div className="bg-gray-900 p-4 rounded font-mono text-center">
                  b = a × Q
                </div>
                <p className="mt-2 text-gray-300">
                  Where <code className="bg-gray-700 px-1 rounded">a</code> is scaling parameter and 
                  <code className="bg-gray-700 px-1 rounded ml-1">Q</code> is total liquidity.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto px-6 py-8">
        {/* Controls and Current State */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ParameterControls 
            onParametersChange={updateParameters}
            currentParams={marketState.summary}
          />
          <MarketState marketState={marketState} />
        </div>

        {/* Trading Interface */}
        <div className="mb-8">
          <TradingInterface
            onExecuteTrade={executeTrade}
            calculateTradeCost={calculateTradeCost}
            marketState={marketState}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <PriceChart 
            priceHistory={marketState.priceHistory}
            currentPrices={marketState.prices}
          />
          <SlippageChart
            calculateSlippageCurve={calculateSlippageCurve}
            marketState={marketState}
          />
        </div>

        {/* Trade History */}
        <TradeHistory tradeHistory={marketState.tradeHistory} />
      </main>
    </div>
  );
};

export default LSLMSRCalculator;
