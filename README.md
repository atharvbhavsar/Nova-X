# Nova-X University Degree Verification Platform

This project implements a Soulbound NFT Degree system on the Ethereum blockchain.

## Prerequisites

- Node.js installed
- Metamask extension installed in browser

## Project Structure

- `smart_contract/`: Hardhat project for Solidity contracts
- `frontend/`: Next.js application for the User Interface

## Setup Instructions

### 1. Smart Contract Deployment

1. Open a terminal in `smart_contract` folder:
   ```bash
   cd smart_contract
   npm install
   ```

2. Start a local blockchain node:
   ```bash
   npx hardhat node
   ```

3. Open a **new** terminal in `smart_contract` folder and deploy the contract:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```
   *Copy the deployed address from the output (e.g., `0x5FbDB2315678afecb367f032d93F642f64180aa3`)*

### 2. Frontend Setup

1. Open `frontend/utils/constants.js` and paste the Contract Address you just copied.

2. Open a terminal in `frontend` folder:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Admin Portal**: Connect as University, upload CSV (simulated) or manually mint degrees.
- **Student Dashboard**: Connect wallet to see your specific degrees.
- **Employer Verification**: Enter a Token ID to verify validity and see details.
- **Revocation**: Admins can revoke degrees, which instantly updates the status to "REVOKED".
