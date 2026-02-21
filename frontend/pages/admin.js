import { useState } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../utils/constants';

export default function Admin() {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('');
  const [studentAddress, setStudentAddress] = useState(''); // Single mint for testing
  const [studentName, setStudentName] = useState('');
  const [degreeName, setDegreeName] = useState('');
  const [gradYear, setGradYear] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploadStatus('Parsing CSV...');
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target.result;
      const rows = text.split('\n').slice(1); // Skip header
      setUploadStatus(`Found ${rows.length} records. Processing...`);
      
      // Here you would loop through rows and mint.
      // For demo, we will just log them.
      console.log(rows);
      
      // Mocking batch process
      for (let row of rows) {
        if (!row) continue;
        const [name, wallet, degree, year] = row.split(',');
        // await mintDegree(wallet.trim(), "ipfs://placeholder", name, degree, year);
      }
      setUploadStatus('Batch Minting Complete (Simulated)');
    };
    reader.readAsText(file);
  };

  const mintDegree = async () => {
    if (!window.ethereum) return alert("Please install MetaMask");
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      setUploadStatus('Minting...');
      const tx = await contract.mintDegree(
        studentAddress, 
        "ipfs://bafkreic...metadata", // Placeholder IPFS 
        studentName, 
        degreeName, 
        gradYear
      );
      await tx.wait();
      setUploadStatus(`Minted successfully! Tx: ${tx.hash}`);
    } catch (err) {
      console.error(err);
      setUploadStatus('Error minting degree.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">University Admin Portal</h2>
        
        <div className="mb-8">
            <h3 className="text-lg font-semibold mb-2">Batch Upload (CSV)</h3>
            <div className="flex items-center space-x-2">
                <input 
                    type="file" 
                    accept=".csv"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100"
                />
                <button 
                    onClick={handleUpload}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Upload
                </button>
            </div>
            {uploadStatus && <p className="mt-2 text-sm text-gray-600">{uploadStatus}</p>}
        </div>

        <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Single Mint (Manual)</h3>
            <div className="space-y-4">
                <input 
                    className="w-full p-2 border rounded" 
                    placeholder="Student Wallet Address" 
                    value={studentAddress}
                    onChange={(e) => setStudentAddress(e.target.value)}
                />
                <input 
                    className="w-full p-2 border rounded" 
                    placeholder="Student Name" 
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                />
                <input 
                    className="w-full p-2 border rounded" 
                    placeholder="Degree Name (e.g. BTech CSE)" 
                    value={degreeName}
                    onChange={(e) => setDegreeName(e.target.value)}
                />
                <input 
                    className="w-full p-2 border rounded" 
                    placeholder="Graduation Year" 
                    value={gradYear}
                    onChange={(e) => setGradYear(e.target.value)}
                />
                <button 
                    onClick={mintDegree}
                    className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                >
                    Mint Degree
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}