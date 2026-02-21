// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract SoulboundDegree is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    struct Degree {
        string studentName;
        string degreeName;
        string graduationDate;
        bool isRevoked;
    }

    mapping(uint256 => Degree) public degrees;
    mapping(address => uint256[]) public studentDegrees;

    event DegreeMinted(address indexed student, uint256 tokenId, string tokenURI);
    event DegreeRevoked(uint256 tokenId);

    constructor() ERC721("University Soulbound Degree", "USB") {}

    function mintDegree(address student, string memory uri, string memory studentName, string memory degreeName, string memory graduationDate) public onlyOwner {
        uint256 tokenId = _tokenIdCounter.current();
        _tokenIdCounter.increment();
        _safeMint(student, tokenId);
        _setTokenURI(tokenId, uri);

        degrees[tokenId] = Degree(studentName, degreeName, graduationDate, false);
        studentDegrees[student].push(tokenId);

        emit DegreeMinted(student, tokenId, uri);
    }

    // Override required by Solidity for ERC721URIStorage
    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    // Override required by Solidity for ERC721URIStorage
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    // Make it Soulbound: Prevent transfer
    function _beforeTokenTransfer(address from, address to, uint256 tokenId, uint256 batchSize)
        internal
        override(ERC721)
    {
        require(from == address(0) || to == address(0), "Err: Soulbound token cannot be transferred");
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }

    function revokeDegree(uint256 tokenId) public onlyOwner {
        require(_exists(tokenId), "Degree does not exist");
        degrees[tokenId].isRevoked = true;
        emit DegreeRevoked(tokenId);
    }

    function isDegreeValid(uint256 tokenId) public view returns (bool) {
        require(_exists(tokenId), "Degree does not exist");
        return !degrees[tokenId].isRevoked;
    }
    
    function getDegreeDetails(uint256 tokenId) public view returns (string memory, string memory, string memory, bool) {
        require(_exists(tokenId), "Degree does not exist");
        Degree memory degree = degrees[tokenId];
        return (degree.studentName, degree.degreeName, degree.graduationDate, degree.isRevoked);
    }
}