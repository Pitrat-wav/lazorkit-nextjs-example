# LazorKit Next.js Integration Example

This is a high-quality, practical integration example of the **LazorKit SDK** within a Next.js (React) environment. It demonstrates how to onboard users using modern biometric authentication (Passkeys) and how to execute gasless transactions on the Solana blockchain.

## 🚀 Key Features

- **Passkey Authentication**: Zero-password, zero-seed-phrase onboarding using device biometrics (FaceID, TouchID, Windows Hello).
- **Smart Wallet Integration**: Uses LazorKit's Smart Accounts for enhanced security and programmability.
- **Gasless Transactions**: Demonstrates how to send transactions where the user pays $0 in gas fees, powered by the LazorKit Paymaster.
- **Next.js & Tailwind CSS**: Built with the latest industry standards for a clean, responsive, and production-ready UI.

---

## 🛠️ Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later)
- [pnpm](https://pnpm.io/) or npm
- A browser that supports Passkeys (Chrome, Safari, Edge)

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/Pitrat-wav/lazorkit-nextjs-example
cd lazorkit-nextjs-example
pnpm install
```

### 3. Run Locally
Start the development server:
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Step-by-Step Tutorials

### Tutorial 1: Onboarding Users with Passkeys
In traditional Web3 apps, users must manage complex 12-word seed phrases. LazorKit replaces this with **Passkeys**.

1. **Implementation**: We use `LazorWallet.create()` from the `@lazorkit/wallet` SDK.
2. **User Experience**: When the user clicks "Create Wallet", the browser triggers a native biometric prompt. 
3. **Outcome**: A smart account is generated on Solana, and the private key is securely managed by the device's hardware enclave (Secure Enclave/TPM).

```typescript
import { LazorWallet } from '@lazorkit/wallet';

const handleConnect = async () => {
  // This single call handles the entire biometric registration flow
  const newWallet = await LazorWallet.create();
  console.log("Connected address:", newWallet.publicKey.toBase58());
};
```

### Tutorial 2: Sending Gasless Transactions
One of the biggest hurdles for new users is needing SOL to pay for transactions. LazorKit's **Paymaster** logic allows apps to sponsor these fees.

1. **Implementation**: We pass a `paymasterUrl` in the options of `sendTransaction`.
2. **Logic**: The transaction is sent to the Paymaster, which signs it as the fee payer and broadcasts it to the network.
3. **Outcome**: The user's SOL balance remains unchanged (or they can have 0 SOL), while the transaction is successfully executed.

```typescript
const signature = await wallet.sendTransaction(transaction, connection, {
  paymasterUrl: "https://paymaster.lazorkit.com/v1/devnet", 
});
```

---

## 💰 Bounty Submission Information

- **Developer:** Pitrat-wav
- **Target Bounty:** LazorKit SDK Integration Bounty (#48)
- **Payment Address (Solana/USDC):** `GKqwBPH4m6bkZj35j3WVvyJHHdUxddtmETH6ZA8W1aZH`

---

## 📜 License
MIT
