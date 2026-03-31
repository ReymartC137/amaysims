const ShoppingCart = require('./src/ShoppingCart');
const { defaultCatalogue, defaultRules } = require('./src/rules');

const pricingRules = {
  catalogue: defaultCatalogue,
  rules: defaultRules
};

function runScenario(scenarioNumber, itemsToAdd, expectedTotal) {
  console.log(`\n============================`);
  console.log(`        Scenario ${scenarioNumber}        `);
  console.log(`============================`);
  
  const cart = new ShoppingCart(pricingRules);
  for (const item of itemsToAdd) {
    if (item.promo) {
       cart.add(item.code, item.promo);
    } else {
       cart.add(item.code);
    }
  }
  
  console.log('Cart Items:');
  cart.items.forEach(item => {
    console.log(`- ${item.quantity} x ${item.name}`);
  });
  
  const total = cart.total;
  console.log(`\nCart Total: $${total.toFixed(2)}`);
  
  if (total === expectedTotal) {
    console.log(`✅ MATCHES Expected Total ($${expectedTotal.toFixed(2)})!`);
  } else {
    console.log(`❌ FAILED! Expected: $${expectedTotal.toFixed(2)}, Got: $${total.toFixed(2)}`);
  }
}

// Scenario 1
runScenario(1, [
  { code: 'ult_small' }, { code: 'ult_small' }, { code: 'ult_small' },
  { code: 'ult_large' }
], 94.70);

// Scenario 2
runScenario(2, [
  { code: 'ult_small' }, { code: 'ult_small' },
  { code: 'ult_large' }, { code: 'ult_large' }, { code: 'ult_large' }, { code: 'ult_large' }
], 209.40);

// Scenario 3
runScenario(3, [
  { code: 'ult_small' },
  { code: 'ult_medium' }, { code: 'ult_medium' }
], 84.70);

// Scenario 4
runScenario(4, [
  { code: 'ult_small' },
  { code: '1gb', promo: 'I<3AMAYSIM' }
], 31.32);

console.log('\nRun `npm test` to execute the full Jest test suite.');
