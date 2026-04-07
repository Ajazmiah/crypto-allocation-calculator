# Crypto Allocation Calculator

A  Vue 3 + Vite application that calculates your crypto allocations (BTC, ETH, etc.) for a given USD amount based on predefined percentages. Uses live rates from the Coinbase API.

## Features

- Live cryptocurrency rates fetched from Coinbase
- Reusable `useCrypto` composable for any crypto
- USD input to calculate allocations
- Displays allocation amounts for each crypto
- Easily extendable for more cryptos

## Getting Started

### Prerequisites

- The client uses Vite, which requires Node >= 20.19.6. (see `.nvmrc` file)
- Note: If you don’t have `nvm` installed. make sure your Node version is >= 20.19.6.

### Using nvm

```bash
# If you have `nvm` installed, run:
nvm use

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
