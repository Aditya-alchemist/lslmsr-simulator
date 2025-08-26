import { useState, useCallback, useMemo } from 'react';
import { LSLMSR } from '../utils/lslmsr';

export const useLSLMSR = (initialB = 50, initialOutcomes = 2) => {
  const [market] = useState(() => new LSLMSR(initialB, initialOutcomes));
  const [refresh, setRefresh] = useState(0);

  // Force re-render by incrementing refresh counter
  const forceUpdate = useCallback(() => {
    setRefresh(prev => prev + 1);
  }, []);

  // Memoized market state
  const marketState = useMemo(() => {
    return {
      prices: market.prices(),
      cost: market.cost(),
      shares: [...market.q],
      summary: market.getSummary(),
      tradeHistory: [...market.tradeHistory],
      priceHistory: [...market.priceHistory]
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [market, refresh]);

  // Market operations
  const executeTrade = useCallback((outcome, shares) => {
    const trade = market.executeTrade(outcome, shares);
    forceUpdate();
    return trade;
  }, [market, forceUpdate]);

  const updateParameters = useCallback((params) => {
    market.setParameters(params);
    forceUpdate();
  }, [market, forceUpdate]);

  const resetMarket = useCallback(() => {
    market.reset();
    forceUpdate();
  }, [market, forceUpdate]);

  const calculateTradeCost = useCallback((outcome, shares) => {
    return market.tradeCost(outcome, shares);
  }, [market]);

  const calculateSlippageCurve = useCallback((outcome, maxShares, steps) => {
    return market.calculateSlippageCurve(outcome, maxShares, steps);
  }, [market]);

  return {
    market,
    marketState,
    executeTrade,
    updateParameters,
    resetMarket,
    calculateTradeCost,
    calculateSlippageCurve,
    forceUpdate
  };
};
