# Document Wallet MVP

A blockchain-verified digital identity document wallet built on Base Sepolia testnet. Users can upload identity documents (ID, Passport, Driver's License), have them attested on the blockchain, and generate QR codes for verification.

## Features

- 🔐 **Secure Document Upload**: Upload ID, Passport, and Driver's License documents
- ⛓️ **Blockchain Attestation**: Documents are hashed and attested on Base Sepolia testnet
- 📱 **QR Code Generation**: Generate QR codes for document verification
- ✅ **Document Verification**: Scan QR codes to verify document authenticity on blockchain
- 🔗 **Wallet Integration**: Connect with Coinbase Wallet and other Web3 wallets
- 🎨 **Modern UI**: Clean, responsive interface built with Next.js and React

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Blockchain**: Base Sepolia Testnet, Solidity
- **Web3**: Wagmi, Viem, Ethers.js
- **UI**: Coinbase OnchainKit, React QR Code
- **Styling**: CSS Modules

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Web3 wallet (Coinbase Wallet recommended)
- Base Sepolia testnet ETH for transactions

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd waitlist-mini-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Smart Contract Deployment

The smart contract needs to be deployed to Base Sepolia testnet:

1. **Contract Location**: `contracts/DocumentWallet.sol`

2. **Deploy the contract** using your preferred method (Hardhat, Remix, etc.)

3. **Update the contract address** in `lib/contract.ts`:
```typescript
export const DOCUMENT_WALLET_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
```

### Base Sepolia Testnet Setup

1. **Add Base Sepolia to your wallet**:
   - Network Name: Base Sepolia
   - RPC URL: https://sepolia.base.org
   - Chain ID: 84532
   - Currency Symbol: ETH
   - Block Explorer: https://sepolia.basescan.org

2. **Get testnet ETH**:
   - Use Base Sepolia faucet or bridge from Ethereum Sepolia

## Usage

### For Users

1. **Connect Wallet**: Click "Connect Wallet" and connect your Web3 wallet
2. **Upload Document**: 
   - Select document type (ID, Passport, Driver's License)
   - Choose file (JPEG, PNG, or PDF, max 5MB)
   - Click "Upload & Attest Document"
3. **Confirm Transaction**: Approve the blockchain transaction in your wallet
4. **Generate QR Code**: Click "Show QR Code" on any verified document
5. **Share for Verification**: Others can scan the QR code to verify authenticity

### For Verifiers

1. **Scan QR Code**: Use any QR code scanner to scan the document QR code
2. **Visit Verification URL**: The QR code contains a URL to the verification page
3. **View Results**: See document details and blockchain verification status

## Project Structure

```
├── app/
│   ├── page.tsx                 # Main document wallet interface
│   ├── layout.tsx              # App layout and providers
│   ├── globals.css             # Global styles
│   ├── page.module.css         # Main page styles
│   ├── rootProvider.tsx        # Web3 and wallet providers
│   └── verify/[hash]/
│       ├── page.tsx            # Document verification page
│       └── verify.module.css   # Verification page styles
├── contracts/
│   └── DocumentWallet.sol      # Smart contract
├── lib/
│   ├── contract.ts             # Contract ABI and configuration
│   └── documentWallet.ts       # Blockchain interaction utilities
└── package.json
```

## Smart Contract Functions

- `attestDocument(string hash, string docType)`: Attest a document on blockchain
- `verifyDocument(string hash)`: Verify if a document exists and get details
- `getUserDocuments(address user)`: Get all documents for a user
- `getDocumentCount()`: Get total number of attested documents

## Security Considerations

- Documents are hashed using SHA-256 before blockchain attestation
- Original files are not stored on blockchain or servers
- Only document hashes and metadata are stored on-chain
- Users maintain full control of their original documents

## Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Environment Variables

Create a `.env.local` file for any environment-specific configurations:

```env
# Add any required environment variables here
```

## Deployment

1. **Build the application**:
```bash
npm run build
```

2. **Deploy to your preferred platform** (Vercel, Netlify, etc.)

3. **Ensure the smart contract is deployed** and the address is updated in the code

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue in the repository or contact the development team.

---

**Note**: This is an MVP (Minimum Viable Product) for demonstration purposes. For production use, additional security audits, testing, and features should be implemented.