"use client";

import React, { useState, useEffect } from 'react';
import { LazorWallet } from '@lazorkit/wallet';
import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { Wallet, Fingerprint, Send, Loader2, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';

// Initialize connection to Solana Devnet
const connection = new Connection("https://api.devnet.solana.com", "confirmed");

export default function Home() {
  const [wallet, setWallet] = useState<any>(null);
  const [address, setAddress] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'info', message: string } | null>(null);
  const [txSignature, setTxSignature] = useState<string>('');

  // 1. Create/Connect Wallet using Passkeys
  const handleConnect = async () => {
    setLoading(true);
    setStatus({ type: 'info', message: 'Authenticating with Passkey...' });
    try {
      // LazorKit simplifies wallet creation to a single call that triggers biometric prompt
      const newWallet = await LazorWallet.create();
      setWallet(newWallet);
      setAddress(newWallet.publicKey.toBase58());
      setStatus({ type: 'success', message: 'Wallet connected successfully!' });
    } catch (err: any) {
      console.error(err);
      setStatus({ type: 'error', message: err.message || 'Failed to connect wallet' });
    } finally {
      setLoading(false);
    }
  };

  // 2. Trigger a Gasless Transaction
  const handleGaslessTransfer = async () => {
    if (!wallet) return;
    
    setLoading(true);
    setStatus({ type: 'info', message: 'Preparing gasless transaction...' });
    
    try {
      // Create a simple transfer transaction to a random address (e.g., burn address or self)
      const recipient = new PublicKey("11111111111111111111111111111111");
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: wallet.publicKey,
          toPubkey: recipient,
          lamports: 0.001 * LAMPORTS_PER_SOL, // 0.001 SOL
        })
      );

      // LazorKit's sendTransaction automatically handles the paymaster logic if configured
      // For this example, we use the default devnet paymaster provided by LazorKit
      const signature = await wallet.sendTransaction(transaction, connection, {
        paymasterUrl: "https://paymaster.lazorkit.com/v1/devnet", // Example paymaster URL
      });

      setTxSignature(signature);
      setStatus({ type: 'success', message: 'Gasless transaction sent!' });
    } catch (err: any) {
      console.error(err);
      setStatus({ type: 'error', message: err.message || 'Transaction failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600 text-white rounded-2xl mb-4">
            <Wallet size={32} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">LazorKit Integration</h1>
          <p className="text-slate-500">Passkeys & Gasless Transactions on Solana</p>
        </header>

        <main className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 space-y-6">
            {!address ? (
              <div className="text-center py-12 space-y-6">
                <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-blue-600">
                  <Fingerprint size={40} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold">Ready to start?</h2>
                  <p className="text-slate-500">Create a smart wallet using your device's biometrics.</p>
                </div>
                <button
                  onClick={handleConnect}
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Fingerprint size={20} />}
                  Create Wallet with Passkey
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Address</p>
                    <p className="font-mono text-sm break-all">{address}</p>
                  </div>
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={24} />
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Demonstrate Gasless Transfer</h3>
                  <p className="text-sm text-slate-500">
                    This transfer costs the user 0 SOL in gas. The transaction fee is covered by the LazorKit Paymaster.
                  </p>
                  <button
                    onClick={handleGaslessTransfer}
                    disabled={loading}
                    className="w-full py-4 bg-slate-900 hover:bg-black text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                    Send 0.001 SOL (Gasless)
                  </button>
                </div>
              </div>
            )}

            {status && (
              <div className={`p-4 rounded-xl flex items-start gap-3 ${
                status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' :
                status.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' :
                'bg-blue-50 text-blue-700 border border-blue-100'
              }`}>
                {status.type === 'success' ? <CheckCircle2 size={20} className="mt-0.5" /> : 
                 status.type === 'error' ? <AlertCircle size={20} className="mt-0.5" /> : 
                 <Loader2 size={20} className="mt-0.5 animate-spin" />}
                <p className="text-sm font-medium">{status.message}</p>
              </div>
            )}

            {txSignature && (
              <a
                href={`https://explorer.solana.com/tx/${txSignature}?cluster=devnet`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 text-blue-600 text-sm font-semibold hover:underline"
              >
                View on Solana Explorer <ExternalLink size={14} />
              </a>
            )}
          </div>
        </main>

        <footer className="text-center text-slate-400 text-sm">
          Built with <span className="text-blue-500 font-bold">LazorKit SDK</span> & Next.js
        </footer>
      </div>
    </div>
  );
}
