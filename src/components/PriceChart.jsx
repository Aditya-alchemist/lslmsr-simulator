import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PriceChart = ({ priceHistory, currentPrices }) => {
  // Prepare chart data
  const chartData = React.useMemo(() => {
    const data = [
      {
        trade: 0,
        label: 'Initial',
        outcomeA: 50,
        outcomeB: 50
      }
    ];

    priceHistory.forEach((entry, index) => {
      data.push({
        trade: entry.trade,
        label: `Trade ${entry.trade}`,
        outcomeA: entry.prices[0] * 100,
        outcomeB: entry.prices[1] * 100
      });
    });

    return data;
  }, [priceHistory]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 p-3 rounded-lg border border-gray-600">
          <p className="text-white font-medium">{`${label}`}</p>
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
        Price Evolution
      </h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="label" 
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis 
              domain={[0, 100]}
              stroke="#9CA3AF"
              fontSize={12}
              label={{ 
                value: 'Price (%)', 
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
              dataKey="outcomeA"
              stroke="#22C55E"
              strokeWidth={3}
              dot={{ fill: '#22C55E', strokeWidth: 2, r: 4 }}
              name="Outcome A"
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="outcomeB"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              name="Outcome B"
              connectNulls={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 text-sm text-gray-400">
        <p>Track how prices change as trades execute. Prices always sum to 100%.</p>
      </div>
    </div>
  );
};

export default PriceChart;
