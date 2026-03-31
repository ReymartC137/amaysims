const ShoppingCart = require('../src/ShoppingCart');
const { defaultCatalogue, defaultRules } = require('../src/rules');

describe('ShoppingCart', () => {
    let pricingRules;

    beforeEach(() => {
        pricingRules = {
            catalogue: defaultCatalogue,
            rules: defaultRules
        };
    });

    test('Scenario 1: 3 x Unlimited 1 GB, 1 x Unlimited 5 GB', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('ult_small');
        cart.add('ult_small');
        cart.add('ult_large');

        expect(cart.total).toBe(94.70);
        expect(cart.items).toEqual(expect.arrayContaining([
            expect.objectContaining({ code: 'ult_small', quantity: 3 }),
            expect.objectContaining({ code: 'ult_large', quantity: 1 })
        ]));
    });

    test('Scenario 2: 2 x Unlimited 1 GB, 4 x Unlimited 5 GB', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('ult_small');
        cart.add('ult_large');
        cart.add('ult_large');
        cart.add('ult_large');
        cart.add('ult_large');

        expect(cart.total).toBe(209.40);
        expect(cart.items).toEqual(expect.arrayContaining([
            expect.objectContaining({ code: 'ult_small', quantity: 2 }),
            expect.objectContaining({ code: 'ult_large', quantity: 4 })
        ]));
    });

    test('Scenario 3: 1 x Unlimited 1 GB, 2 x Unlimited 2 GB', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('ult_medium');
        cart.add('ult_medium');

        expect(cart.total).toBe(84.70);
        expect(cart.items).toEqual(expect.arrayContaining([
            expect.objectContaining({ code: 'ult_small', quantity: 1 }),
            expect.objectContaining({ code: 'ult_medium', quantity: 2 }),
            expect.objectContaining({ code: '1gb', quantity: 2 })
        ]));
    });

    test('Scenario 4: 1 x Unlimited 1 GB, 1 x 1 GB Data-pack with I<3AMAYSIM promo', () => {
        const cart = new ShoppingCart(pricingRules);
        cart.add('ult_small');
        cart.add('1gb', 'I<3AMAYSIM');

        expect(cart.total).toBe(31.32);
        expect(cart.items).toEqual(expect.arrayContaining([
            expect.objectContaining({ code: 'ult_small', quantity: 1 }),
            expect.objectContaining({ code: '1gb', quantity: 1 })
        ]));
    });
});
