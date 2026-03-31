const defaultCatalogue = {
  ult_small: { name: 'Unlimited 1GB', price: 24.90 },
  ult_medium: { name: 'Unlimited 2GB', price: 29.90 },
  ult_large: { name: 'Unlimited 5GB', price: 44.90 },
  '1gb': { name: '1 GB Data-pack', price: 9.90 }
};

const threeForTwoRule = {
   apply: (state, catalogue) => {
      const qty = state.quantities['ult_small'] || 0;
      const freeCount = Math.floor(qty / 3);
      if (freeCount > 0) {
          const itemPrice = catalogue['ult_small'].price;
          state.totalDiscounts += freeCount * itemPrice;
      }
      return state;
   }
};

const bulkDiscountRule = {
   apply: (state, catalogue) => {
      const qty = state.quantities['ult_large'] || 0;
      if (qty > 3) {
          state.itemPrices['ult_large'] = 39.90;
      }
      return state;
   }
};

const bundleRule = {
   apply: (state, catalogue) => {
      const qty = state.quantities['ult_medium'] || 0;
      if (qty > 0) {
          state.freeItems['1gb'] = (state.freeItems['1gb'] || 0) + qty;
      }
      return state;
   }
};

const promoCodeRule = {
   apply: (state, catalogue) => {
      if (state.promoCode === 'I<3AMAYSIM') {
          // Calculate subtotals before this rule
          let subtotal = 0;
          for (const [code, qty] of Object.entries(state.quantities)) {
             const basePrice = catalogue[code].price;
             const effectivePrice = state.itemPrices[code] !== undefined ? state.itemPrices[code] : basePrice;
             subtotal += (qty * effectivePrice);
          }
          subtotal -= state.totalDiscounts;

          // Apply 10% discount on the remaining total
          state.totalDiscounts += subtotal * 0.10;
      }
      return state;
   }
};

const defaultRules = [
    threeForTwoRule,
    bulkDiscountRule,
    bundleRule,
    promoCodeRule
];

module.exports = {
    defaultCatalogue,
    defaultRules,
    threeForTwoRule,
    bulkDiscountRule,
    bundleRule,
    promoCodeRule
};
