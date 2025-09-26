// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DocumentWallet {
    struct Document {
        string documentHash;
        string documentType; // "ID", "PASSPORT", "DRIVERS_LICENSE"
        address owner;
        uint256 timestamp;
        bool isVerified;
    }
    
    mapping(bytes32 => Document) public documents;
    mapping(address => bytes32[]) public userDocuments;
    
    event DocumentAttested(
        bytes32 indexed documentId,
        address indexed owner,
        string documentType,
        string documentHash,
        uint256 timestamp
    );
    
    event DocumentVerified(
        bytes32 indexed documentId,
        address indexed verifier
    );
    
    function attestDocument(
        string memory _documentHash,
        string memory _documentType
    ) external returns (bytes32) {
        bytes32 documentId = keccak256(
            abi.encodePacked(_documentHash, msg.sender, block.timestamp)
        );
        
        documents[documentId] = Document({
            documentHash: _documentHash,
            documentType: _documentType,
            owner: msg.sender,
            timestamp: block.timestamp,
            isVerified: true
        });
        
        userDocuments[msg.sender].push(documentId);
        
        emit DocumentAttested(
            documentId,
            msg.sender,
            _documentType,
            _documentHash,
            block.timestamp
        );
        
        return documentId;
    }
    
    function verifyDocument(bytes32 _documentId) 
        external 
        view 
        returns (
            string memory documentHash,
            string memory documentType,
            address owner,
            uint256 timestamp,
            bool isVerified
        ) 
    {
        Document memory doc = documents[_documentId];
        require(doc.owner != address(0), "Document does not exist");
        
        return (
            doc.documentHash,
            doc.documentType,
            doc.owner,
            doc.timestamp,
            doc.isVerified
        );
    }
    
    function getUserDocuments(address _user) 
        external 
        view 
        returns (bytes32[] memory) 
    {
        return userDocuments[_user];
    }
    
    function getDocumentCount(address _user) 
        external 
        view 
        returns (uint256) 
    {
        return userDocuments[_user].length;
    }
}