# Amaysim Shopping Cart Exercise

This project is a flexible Javascript implementation of the Amaysim Shopping Cart exercise.
It is built adhering to the requirements constraints: using vanilla JavaScript and no framework/external libraries outside of `jest` for testing.

## Prerequisites
- Node.js (v14 or higher is recommended)
- npm (Node Package Manager)

## Setup instructions
1. Navigate to the project directory:
   ```bash
   cd /Users/senpai/AGProjects/amaysims/shopping-cart
   ```
2. Install dependencies (specifically Jest for testing):
   ```bash
   npm install
   ```

## Running the application
To see the output of the 4 defined scenarios, run the `index.js` file:
```bash
npm start
```
This application will output the Cartesian result to the terminal. It verifies the calculations match the required output precisely.

## Running Tests
I've included a Jest test suite `test/ShoppingCart.test.js` covering all specified edge cases and rules logic matching precisely to the criteria.

Execute the test runner:
```bash
npm test
```

## Architecture Details
Given the instructions calling for flexibility in pricing rules, the Cart takes an initial Object containing `catalogue` and `rules`. This allows modifying base products or applying new calculation logic without mutating the core `ShoppingCart` implementation. 
The cart state is reconstructed correctly taking into account combined bundle-promoted items and variable per-cart reductions to satisfy dynamic discount order dependencies.
