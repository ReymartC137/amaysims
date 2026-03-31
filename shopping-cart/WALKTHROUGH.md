# Amaysim Shopping Cart - Step-by-Step Walkthrough

Below is a detailed breakdown of how this solution was designed and implemented to satisfy the Amaysim Shopping Cart exercise scenarios.

## 1. Analyzing Requirements & Setting the Architecture Strategy
First, I looked at the business constraints: 
* The interface had `cart.add()` methods and `.total` getters.
* Pricing structures change fast, so a rigid `IF/ELSE` block inside an `.add()` logic flow would be an anti-pattern and hard to maintain ("the rules around this need to be as flexible as possible").

**Decision**: Use a **Rules Engine** architecture. The cart should act purely as a state machine that collects raw inventory, and only crunch the prices *when specifically asked for a total*. 

## 2. Setting Up the Node.js Test Environment
I initialized the project in `/Users/senpai/AGProjects/amaysims/shopping-cart`:
* Generated a `package.json` with `npm init -y`.
* Installed `jest` (`npm install --save-dev jest`) to create an automated, verifiable test suite mapping 1:1 to your 4 scenario tables. 

## 3. Creating the Rules Engine (`src/rules.js`)
Instead of hardcoding prices in the Cart, I created a decoupled file containing:
* **The Catalogue**: A master object declaring base prices (e.g., `ult_small`: $24.90).
* **Isolated Rule Functions**: I translated each pricing edge case into its own independent function modifier:
  * **`threeForTwoRule`**: Detects if we have > 3 of `ult_small`. If so, dynamically calculates a mathematical discount offset.
  * **`bulkDiscountRule`**: Detects if we have > 3 of `ult_large`. Instead of a subtotal offset, it overrides the **line-item price** of the products directly to $39.90.
  * **`bundleRule`**: If it sees an `ult_medium`, it intercepts the cart state and forcefully injects a free `1gb` Data-pack into a designated "freebies" metadata list.
  * **`promoCodeRule`**: It executes *last*, looking explicitly at the cart's overall subtotal (with previous discounts already applied) and hacks off 10%. 

## 4. Implementing the Class (`src/ShoppingCart.js`)
I built the `ShoppingCart` class utilizing late-evaluation computing:
* **`constructor(pricingRules)`**: Ingests our decoupled rules and establishes a clean `$0.00` cart.
* **`add(itemCode, promoCode)`**: Doesn't calculate anything. It literally just pushes IDs into a `this.rawItems` array. This makes adding items O(1) in speed and guarantees that order of operations ("*Customers can add items to the cart in any order*") doesn't alter math output or cause spaghetti code recalculations!
* **`evaluateCart()`**: Our private core processor. Whenever output is needed, it spins up a blank state dictionary (`quantities`, `freeItems`, `totalDiscounts`) and loops through every rule configured in `src/rules.js`, giving each rule a chance to mutate the metadata.
* **`get total`**: Iterates through whatever `evaluateCart` decided was true, sums up line-item prices, minus absolute discounts, and floors everything to `2` decimal places.
* **`get items`**: Renders out array values gracefully so it can merge `paid items` and `bundled free items` (like combining 2 bought gigabytes with 2 promotional free ones) to return total item clusters accurately for visual presentation.

## 5. Test Verification (`test/ShoppingCart.test.js`)
Before demonstrating it to you visually, I built out tests simulating the **exact cart flows** shown in your prompt using Jest. 
* E.g., Adding *1x 1gb pack* with the *promo code*, and ensuring it dynamically resulted in $31.32.

## 6. The User Interface (`index.js`) 
Because instructions explicitly stated "*don't build guis etc*", I wrote a quick programmatic terminal loop traversing through the JSON array mimicking your scenario tables to iterate outcomes gracefully into the developer console using simple `console.log()` statements.
