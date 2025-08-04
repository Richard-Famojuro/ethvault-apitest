# ETHVault - Ethereum Staking & Governance Platform

ETHVault is a decentralized platform for Ethereum staking, governance, and participation in the Ethereum ecosystem. It allows users to stake ETH, earn rewards, and vote on proposals that shape the future of the protocol.


## Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Blockchain Interaction**: ethers.js
- **Smart Contracts**: Solidity (ERC20-based tokens)
- **UI Components**: shadcn/ui
- **State Management**: React Hooks

## Smart Contracts

The platform is built on four main smart contracts:

1. **DepositETH (dETH)**: ERC20 token that users receive when depositing ETH
2. **StakedETH (sETH)**: ERC20 token that users receive when staking dETH
3. **Governance**: Handles proposal creation, voting, and execution
4. **StakingDashboard**: Provides statistics and leaderboard functionality

### Prerequisites

- Node.js 20.19.2 or 20.12.2 higher
- Metamask or another Ethereum wallet
- Access to Ethereum Holesky testnet

### Installation

1. Install dependencies:
   ```bash
   npm run install:all
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000] in your browser.

## Project Structure

```
ethvault/
├── app/                  # Next.js app router pages
├── components/           # React components
│   ├── layout/           # Layout components
│   └── ui/               # UI components
├── contracts/            # Smart contract source code
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and ABIs
│   └── abis/             # Contract ABIs
├── public/               # Static assets
│── styles/               # Global styles
└── sever/                # Backend
```
## Developer Test Contribution — Richard Famojuro
As part of the EthVault Blockchain Developer Test, I implemented a custom API route that integrates with a live Ethereum smart contract.

## Feature Built
API Route: /api/tedapitest

Functionality: Fetches metadata from the USDT smart contract (Ethereum Mainnet)

Tech Used: ethers.js, Next.js, Infura RPC

## What It Returns
Token name

Token symbol

Total supply (formatted in USDT)

## Code Location
bash
Copy
Edit
app/api/tedapitest/route.ts
## How to Test It
Run the development server:

bash
Copy
Edit
npm run dev
Visit:

bash
Copy
Edit
http://localhost:3000/api/tedapitest
Check your terminal console — the USDT contract data will be logged.

## How to Push the Updated README to GitHub
Save the file as README.md.

Open your terminal and run:

bash
Copy
Edit
git add README.md
git commit -m "Update README with developer test contribution details"
git push
Visit your GitHub repo:
👉 https://github.com/Richard-Famojuro/ethvault-apitest

yaml
Copy
Edit

