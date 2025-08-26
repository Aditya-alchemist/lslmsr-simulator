/**
 * LS-LMSR Implementation based on XO.Market Research Paper
 * Mathematical formulation from Section 6: Mathematical Formulation of LS-LMSR
 */
export class LSLMSR {
  constructor(b = 50, outcomes = 2, a = 0.1) {
    this.b = b;                    // Liquidity parameter
    this.a = a;                    // Liquidity scaling parameter
    this.outcomes = outcomes;
    this.q = Array(outcomes).fill(0);  // Share quantities vector
    this.fee = 0.01;              // Trading fee (1%)
    this.tradeHistory = [];
    this.priceHistory = [];
  }

  /**
   * Cost function: C(q) = b * log(∑ᵢ exp(qᵢ/b))
   * From equation (1) in the research paper
   */
  cost() {
    let sumExp = 0;
    for (let i = 0; i < this.q.length; i++) {
      sumExp += Math.exp(this.q[i] / this.b);
    }
    return this.b * Math.log(sumExp);
  }

  /**
   * Price function: pᵢ = exp(qᵢ/b) / ∑ⱼ exp(qⱼ/b)
   * From equation (2) in the research paper
   */
  prices() {
    let denominator = 0;
    for (let i = 0; i < this.q.length; i++) {
      denominator += Math.exp(this.q[i] / this.b);
    }
    
    return this.q.map(qi => Math.exp(qi / this.b) / denominator);
  }

  /**
   * Calculate total liquidity Q and update b accordingly
   * From equation (3): b = a * Q
   */
  updateLiquidity(totalLiquidity) {
    this.b = this.a * totalLiquidity;
  }

  /**
   * Calculate cost of buying delta shares of outcome idx
   */
  tradeCost(idx, delta) {
    if (idx < 0 || idx >= this.q.length) {
      throw new Error('Invalid outcome index');
    }

    const costBefore = this.cost();
    
    // Temporarily update shares to calculate new cost
    const originalShares = this.q[idx];
    this.q[idx] += delta;
    const costAfter = this.cost();
    
    // Restore original state
    this.q[idx] = originalShares;
    
    const baseCost = costAfter - costBefore;
    const feeAmount = baseCost * this.fee;
    
    return baseCost + feeAmount;
  }

  /**
   * Execute a trade and update market state
   */
  executeTrade(idx, delta) {
    if (idx < 0 || idx >= this.q.length) {
      throw new Error('Invalid outcome index');
    }

    const costBefore = this.cost();
    const pricesBefore = this.prices();
    
    // Execute the trade
    this.q[idx] += delta;
    
    const costAfter = this.cost();
    const pricesAfter = this.prices();
    
    const baseCost = costAfter - costBefore;
    const feeAmount = baseCost * this.fee;
    const totalCost = baseCost + feeAmount;
    const avgPrice = totalCost / delta;
    const slippage = ((avgPrice - pricesBefore[idx]) / pricesBefore[idx]) * 100;

    // Record trade
    const trade = {
      id: this.tradeHistory.length + 1,
      outcome: idx,
      shares: delta,
      cost: totalCost,
      avgPrice: avgPrice,
      slippage: slippage,
      pricesBefore: [...pricesBefore],
      pricesAfter: [...pricesAfter],
      timestamp: new Date()
    };

    this.tradeHistory.push(trade);
    this.priceHistory.push({
      trade: trade.id,
      prices: [...pricesAfter],
      timestamp: trade.timestamp
    });

    return trade;
  }

  /**
   * Calculate slippage curve for visualization
   */
  calculateSlippageCurve(outcome, maxShares = 50, steps = 20) {
    const curve = [];
    const stepSize = maxShares / steps;
    
    for (let i = 1; i <= steps; i++) {
      const shares = stepSize * i;
      const cost = this.tradeCost(outcome, shares);
      const avgPrice = cost / shares;
      const currentPrice = this.prices()[outcome];
      const slippage = ((avgPrice - currentPrice) / currentPrice) * 100;
      
      curve.push({
        shares: shares,
        slippage: Math.max(0, slippage), // Ensure non-negative
        cost: cost,
        avgPrice: avgPrice
      });
    }
    
    return curve;
  }

  /**
   * Reset market to initial state
   */
  reset() {
    this.q.fill(0);
    this.tradeHistory = [];
    this.priceHistory = [];
  }

  /**
   * Update market parameters
   */
  setParameters(params) {
    if (params.b !== undefined) this.b = params.b;
    if (params.a !== undefined) this.a = params.a;
    if (params.fee !== undefined) this.fee = params.fee / 100;
    if (params.initialShares !== undefined) {
      this.q.fill(params.initialShares);
    }
  }

  /**
   * Get comprehensive market summary
   */
  getSummary() {
    const prices = this.prices();
    const totalLiquidity = this.b / this.a; // Q = b/a from equation (3)
    
    return {
      liquidity: this.b,
      totalLiquidity: totalLiquidity,
      scalingParameter: this.a,
      shares: [...this.q],
      prices: prices,
      cost: this.cost(),
      fee: this.fee * 100,
      totalTrades: this.tradeHistory.length,
      totalVolume: this.tradeHistory.reduce((sum, trade) => sum + trade.cost, 0)
    };
  }

  /**
   * Export data for sharing and analysis
   */
  exportData() {
    return {
      parameters: {
        b: this.b,
        a: this.a,
        fee: this.fee,
        outcomes: this.outcomes
      },
      currentState: {
        shares: [...this.q],
        prices: this.prices(),
        cost: this.cost()
      },
      history: {
        trades: [...this.tradeHistory],
        prices: [...this.priceHistory]
      },
      timestamp: new Date().toISOString()
    };
  }
}
