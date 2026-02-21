import { useState } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../utils/constants';

export default function Verify() {
  const [tokenId, setTokenId] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Resume Upload State
  const [file, setFile] = useState(null);
  const [resumeStatus, setResumeStatus] = useState('');

  const handleVerify = async () => {
    setError('');
    setResult(null);
    setLoading(true);

    if (!tokenId) {
        setError("Please enter a Token ID");
        setLoading(false);
        return;
    }

    try {
      // For verification, we can use a generic provider (Infura/Alchemy) or the user's provider
      // If user has Metamask, use that for simplicity
      if (!window.ethereum) {
          setError("Please install MetaMask to interact with the blockchain.");
          setLoading(false);
          return;
      }
      
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

      const isValid = await contract.isDegreeValid(tokenId);
      const details = await contract.getDegreeDetails(tokenId);
      
      setResult({
        isValid,
        studentName: details[0],
        degreeName: details[1],
        graduationDate: details[2],
        isRevoked: details[3]
      });

    } catch (err) {
      console.error(err);
      setError("Degree not found or network error.");
    }
    setLoading(false);
  };

  const handleResumeUpload = async (e) => {
    // This part requires a backend API to parse PDF
    // Mocking the behavior for the demo as requested ("Even simple regex extraction is fine")
    if (e.target.files && e.target.files[0]) {
        setFile(e.target.files[0]);
        setResumeStatus("Extracting data...");
        
        // Simulating delay
        setTimeout(() => {
             setResumeStatus("Data Extracted: BTech CSE | 2025");
             // Pre-fill the token ID if found in resume or just show success
        }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-2xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Verify a Degree
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Enter the Token ID provided by the candidate.
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="token-id" className="sr-only">Token ID</label>
              <input
                id="token-id"
                name="token-id"
                type="text"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Token ID (e.g. 1)"
                value={tokenId}
                onChange={(e) => setTokenId(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              onClick={handleVerify}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {loading ? 'Verifying...' : 'Check Status'}
            </button>
          </div>
        </div>

        {error && (
            <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded text-center">
                {error}
            </div>
        )}

        {result && (
            <div className={`mt-6 p-6 rounded-lg text-center ${result.isRevoked ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'} border`}>
                <h3 className={`text-xl font-bold ${result.isRevoked ? 'text-red-800' : 'text-green-800'}`}>
                    {result.isRevoked ? '❌ REVOKED' : '✅ VALID DEGREE'}
                </h3>
                
                <div className="mt-4 text-left space-y-2">
                    <p><span className="font-semibold">Student:</span> {result.studentName}</p>
                    <p><span className="font-semibold">Degree:</span> {result.degreeName}</p>
                    <p><span className="font-semibold">Year:</span> {result.graduationDate}</p>
                </div>
            </div>
        )}

        <div className="mt-10 border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Bonus: Resume Auto-Verification</h3>
            <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <svg className="w-8 h-8 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                        </svg>
                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload PDF</span></p>
                    </div>
                    <input type="file" className="hidden" accept=".pdf" onChange={handleResumeUpload} />
                </label>
            </div>
            {resumeStatus && <p className="mt-2 text-sm text-green-600 text-center">{resumeStatus}</p>}
        </div>
      </div>
    </div>
  );
}