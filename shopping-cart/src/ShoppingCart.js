class ShoppingCart {
  constructor(pricingRules) {
    this.rules = pricingRules.rules || [];
    this.catalogue = pricingRules.catalogue || {};
    this.rawItems = [];
    this.promo = null;
  }

  add(itemCode, promoCode) {
     this.rawItems.push(itemCode);
     if (promoCode) {
       this.promo = promoCode;
     }
  }

  evaluateCart() {
     const quantities = {};
     this.rawItems.forEach(code => {
       quantities[code] = (quantities[code] || 0) + 1;
     });

     let cartState = {
       quantities: { ...quantities },
       freeItems: {},
       itemPrices: {},
       totalDiscounts: 0,
       promoCode: this.promo
     };

     // Apply sequential rules
     for (const rule of this.rules) {
        cartState = rule.apply(cartState, this.catalogue);
     }

     return cartState;
  }

  get items() {
     const state = this.evaluateCart();
     const result = [];
     
     const allCodes = new Set([
         ...Object.keys(state.quantities), 
         ...Object.keys(state.freeItems)
     ]);

     for (const code of allCodes) {
        const qty = (state.quantities[code] || 0) + (state.freeItems[code] || 0);
        if (qty > 0) {
            const name = this.catalogue[code] ? this.catalogue[code].name : code;
            result.push({ code, name, quantity: qty });
        }
     }
     
     return result;
  }

  get total() {
     const state = this.evaluateCart();
     let total = 0;

     for (const [code, qty] of Object.entries(state.quantities)) {
       const basePrice = this.catalogue[code] ? this.catalogue[code].price : 0;
       const effectivePrice = state.itemPrices[code] !== undefined ? state.itemPrices[code] : basePrice;
       total += (qty * effectivePrice);
     }

     total -= state.totalDiscounts;
     
     return parseFloat(total.toFixed(2));
  }
}

module.exports = ShoppingCart;
