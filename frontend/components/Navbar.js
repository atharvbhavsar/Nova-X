import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [walletAddress, setWalletAddress] = useState('');

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Error connecting wallet", error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  return (
    <nav className="flex items-center justify-between flex-wrap bg-blue-600 p-6">
      <div className="flex items-center flex-shrink-0 text-white mr-6">
        <span className="font-semibold text-xl tracking-tight">Nova University</span>
      </div>
      <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto">
        <div className="text-sm lg:flex-grow">
          <Link legacyBehavior href="/">
            <a className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4">
              Home
            </a>
          </Link>
          <Link legacyBehavior href="/admin">
            <a className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4">
              Admin Portal
            </a>
          </Link>
          <Link legacyBehavior href="/student">
            <a className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white mr-4">
              Student Dashboard
            </a>
          </Link>
          <Link legacyBehavior href="/verify">
            <a className="block mt-4 lg:inline-block lg:mt-0 text-blue-200 hover:text-white">
              Verify Degree
            </a>
          </Link>
        </div>
        <div>
          <button 
            onClick={connectWallet}
            className="inline-block text-sm px-4 py-2 leading-none border rounded text-white border-white hover:border-transparent hover:text-blue-500 hover:bg-white mt-4 lg:mt-0"
          >
            {walletAddress ? `Connected: ${walletAddress.substring(0, 6)}...` : 'Connect Wallet'}
          </button>
        </div>
      </div>
    </nav>
  );
}