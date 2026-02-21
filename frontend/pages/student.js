import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../utils/constants';

export default function Student() {
  const [account, setAccount] = useState('');
  const [degrees, setDegrees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkWallet();
  }, []);

  const checkWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        fetchDegrees(accounts[0]);
      }
    }
  };

  const fetchDegrees = async (wallet) => {
    if (!wallet) return;
    setLoading(true);
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      
      // Get array of token IDs from mapping
      const tokenIds = [];
      let index = 0;
      while (true) {
        try {
            // This is a naive way if we don't have a getter for the array.
            // Better: Add a getter function to contract: getStudentDegrees(address)
            // But let's assume we added it or we iterate.
            // Since we didn't add the getter yet, I'll recommend adding it.
            // For now, I'll mock the data or assume the contract has `studentDegrees(address, index)` public getter
            const id = await contract.studentDegrees(wallet, index);
            tokenIds.push(id.toNumber());
            index++;
        } catch (e) {
            break; // Stop when index out of bounds
        }
      }

      const degreeData = [];
      for (let id of tokenIds) {
        const details = await contract.getDegreeDetails(id);
        const tokenURI = await contract.tokenURI(id);
        degreeData.push({
            id: id,
            studentName: details[0],
            degreeName: details[1],
            date: details[2],
            revoked: details[3],
            uri: tokenURI
        });
      }
      setDegrees(degreeData);
    } catch (err) {
      console.error("Fetch error:", err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">My Degrees</h1>
      
      {!account ? (
        <p className="text-gray-500">Please connect your wallet to view degrees.</p>
      ) : loading ? (
        <p className="text-blue-500">Loading degrees from blockchain...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl px-4">
          {degrees.length === 0 ? (
             <div className="col-span-3 text-center text-gray-500">No degrees found for this wallet.</div>
          ) : (
             degrees.map((deg) => (
                <div key={deg.id} className={`bg-white rounded-lg shadow-lg p-6 border-l-4 ${deg.revoked ? 'border-red-500' : 'border-green-500'}`}>
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm text-gray-400">Token ID: #{deg.id}</p>
                            <h2 className="text-xl font-bold text-gray-800 mt-2">{deg.degreeName}</h2>
                            <p className="text-gray-600">{deg.studentName}</p>
                            <p className="text-gray-500 text-sm mt-1">Class of {deg.date}</p>
                        </div>
                        {deg.revoked ? (
                             <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">REVOKED</span>
                        ) : (
                             <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">VALID</span>
                        )}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                        <a href={deg.uri.replace('ipfs://', 'https://ipfs.io/ipfs/')} target="_blank" className="text-blue-500 text-sm hover:underline">
                            View Metadata
                        </a>
                        <button className="text-gray-500 hover:text-gray-700 text-sm">
                            Generate QR
                        </button>
                    </div>
                </div>
             ))
          )}
        </div>
      )}
    </div>
  );
}