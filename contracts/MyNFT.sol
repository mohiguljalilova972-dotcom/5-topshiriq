// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    event NFTMinted(address indexed recipient, uint256 indexed tokenId, string tokenURI);

    constructor() ERC721("ArtGalleryNFT", "AGN") Ownable(msg.sender) {}

    // Asosiy Mint funksiyasi (Foydalanuvchilar o'zi uchun NFT yaratishi mumkin)
    function mintNFT(address recipient, string memory tokenURI)
        public
        returns (uint256)
    {
        uint256 tokenId = _nextTokenId++;
        _mint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI);

        emit NFTMinted(recipient, tokenId, tokenURI);
        return tokenId;
    }

    // Jami qancha NFT yasalganligini ko'rsatuvchi ma'lumot
    function getTotalMinted() public view returns (uint256) {
        return _nextTokenId;
    }
}
