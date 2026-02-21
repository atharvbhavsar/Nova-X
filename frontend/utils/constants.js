export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Replace after deployment

export const CONTRACT_ABI = [
  "function mintDegree(address student, string memory uri, string memory studentName, string memory degreeName, string memory graduationDate) public",
  "function revokeDegree(uint256 tokenId) public",
  "function isDegreeValid(uint256 tokenId) public view returns (bool)",
  "function getDegreeDetails(uint256 tokenId) public view returns (string memory, string memory, string memory, bool)",
  "function ownerOf(uint256 tokenId) public view returns (address)",
  "function tokenURI(uint256 tokenId) public view returns (string memory)",
  "event DegreeMinted(address indexed student, uint256 tokenId, string tokenURI)",
  "event DegreeRevoked(uint256 tokenId)"
];