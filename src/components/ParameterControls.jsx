import React, { useState } from 'react';
import { PRESETS } from '../utils/presets';

const ParameterControls = ({ onParametersChange, currentParams }) => {
  const [b, setB] = useState(50);
  const [initialShares, setInitialShares] = useState(10);
  const [fee, setFee] = useState(1.0);
  const [scalingParam, setScalingParam] = useState(0.1);

  const handleParameterChange = (param, value) => {
    const newParams = { [param]: value };
    onParametersChange(newParams);
    
    switch (param) {
      case 'b':
        setB(value);
        break;
      case 'initialShares':
        setInitialShares(value);
        break;
      case 'fee':
        setFee(value);
        break;
      case 'a':
        setScalingParam(value);
        break;
      default:
        break;
    }
  };

  const loadPreset = (presetName) => {
    if (!PRESETS[presetName]) return;
    
    const preset = PRESETS[presetName];
    setB(preset.b);
    setInitialShares(preset.initialShares);
    setFee(preset.fee);
    
    onParametersChange({
      b: preset.b,
      initialShares: preset.initialShares,
      fee: preset.fee
    });
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h2 className="text-2xl font-semibold mb-4 text-purple-300">
        Market Parameters
      </h2>
      
      <div className="space-y-6">
        {/* Liquidity Parameter */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Liquidity Parameter (b): {b}
          </label>
          <input
            type="range"
            min="1"
            max="500"
            value={b}
            onChange={(e) => handleParameterChange('b', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Low Liquidity</span>
            <span>High Liquidity</span>
          </div>
        </div>

        {/* Initial Shares */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Initial Shares: {initialShares}
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={initialShares}
            onChange={(e) => handleParameterChange('initialShares', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        {/* Trading Fee */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Trading Fee: {fee}%
          </label>
          <input
            type="range"
            min="0"
            max="5"
            step="0.1"
            value={fee}
            onChange={(e) => handleParameterChange('fee', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        {/* Scaling Parameter */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Scaling Parameter (a): {scalingParam}
          </label>
          <input
            type="range"
            min="0.01"
            max="1"
            step="0.01"
            value={scalingParam}
            onChange={(e) => handleParameterChange('a', parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
          <p className="text-xs text-gray-400 mt-1">
            Controls how liquidity affects market depth (b = a × Q)
          </p>
        </div>

        {/* Presets */}
        <div>
          <label className="block text-sm font-medium mb-2">Quick Presets</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(PRESETS).map(presetName => (
              <button
                key={presetName}
                onClick={() => loadPreset(presetName)}
                className="bg-purple-600 hover:bg-purple-700 px-3 py-2 rounded text-sm transition capitalize"
              >
                {presetName.replace(/([A-Z])/g, ' $1').trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Current Market Info */}
        <div className="bg-gray-900 rounded-lg p-4">
          <h3 className="font-semibold mb-2 text-gray-300">Current Market</h3>
          <div className="text-sm text-gray-400 space-y-1">
            <div>Total Liquidity: {currentParams.totalLiquidity?.toFixed(2)}</div>
            <div>Total Trades: {currentParams.totalTrades}</div>
            <div>Volume: ${currentParams.totalVolume?.toFixed(4)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParameterControls;
