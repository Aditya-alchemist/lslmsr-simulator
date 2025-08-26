import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SlippageChart = ({ calculateSlippageCurve, marketState }) => {
  const [data, setData] = React.useState([]);

  React.useEffect(() => {
    const curve0 = calculateSlippageCurve(0, 50, 20);
    const curve1 = calculateSlippageCurve(1, 50, 20);
    
    const formattedData = curve0.map((point, idx) => ({
      shares: point.shares.toFixed(1),
      OutcomeA: point.slippage,
      OutcomeB: curve1[idx].slippage
    }));
    
    setData(formattedData);
  }, [marketState, calculateSlippageCurve]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 p-3 rounded-lg border border-gray-600">
          <p className="text-white font-medium">{`Shares: ${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value.toFixed(2)}%`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-xl font-semibold mb-4 text-purple-300">
        Slippage Analysis
      </h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="shares" 
              stroke="#9CA3AF"
              fontSize={12}
              label={{ 
                value: 'Trade Size (Shares)', 
                position: 'insideBottom', 
                offset: -10,
                style: { textAnchor: 'middle', fill: '#9CA3AF' }
              }}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              label={{ 
                value: 'Slippage (%)', 
                angle: -90, 
                position: 'insideLeft',
                style: { textAnchor: 'middle', fill: '#9CA3AF' }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ color: '#9CA3AF' }}
            />
            <Line
              type="monotone"
              dataKey="OutcomeA"
              stroke="#EF4444"
              strokeWidth={3}
              dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
              name="Outcome A Slippage"
            />
            <Line
              type="monotone"
              dataKey="OutcomeB"
              stroke="#A78BFA"
              strokeWidth={3}
              dot={{ fill: '#A78BFA', strokeWidth: 2, r: 4 }}
              name="Outcome B Slippage"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 text-sm text-gray-400">
        <p>Shows how slippage increases with trade size for different outcomes.</p>
      </div>
    </div>
  );
};

export default SlippageChart;
