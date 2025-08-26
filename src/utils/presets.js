export const PRESETS = {
  balanced: {
    b: 50,
    initialShares: 10,
    fee: 1.0,
    a: 0.1
  },
  highLiquidity: {
    b: 200,
    initialShares: 50,
    fee: 0.5,
    a: 0.15
  },
  lowLiquidity: {
    b: 10,
    initialShares: 2,
    fee: 2.0,
    a: 0.05
  },
  imbalanced: {
    b: 100,
    initialShares: 25,
    fee: 1.0,
    a: 0.1,
    customShares: [25, 5]
  }
};
