import { ethers } from 'ethers';
import { DOCUMENT_WALLET_ABI, DOCUMENT_WALLET_ADDRESS, BASE_SEPOLIA_CONFIG } from './contract';

export interface Document {
  hash: string;
  docType: string;
  owner: string;
  timestamp: bigint;
  isVerified: boolean;
}

export interface DocumentUpload {
  file: File;
  type: string;
  hash: string;
}

export class DocumentWalletService {
  private provider: ethers.JsonRpcProvider;
  private contract: ethers.Contract;

  constructor() {
    this.provider = new ethers.JsonRpcProvider(BASE_SEPOLIA_CONFIG.rpcUrl);
    this.contract = new ethers.Contract(
      DOCUMENT_WALLET_ADDRESS,
      DOCUMENT_WALLET_ABI,
      this.provider
    );
  }

  // Attest a document on the blockchain
  async attestDocument(
    signer: ethers.Signer,
    documentHash: string,
    documentType: string
  ): Promise<string> {
    try {
      const contractWithSigner = this.contract.connect(signer) as any;
      
      // Call the attestDocument function
      const tx = await contractWithSigner.attestDocument(documentHash, documentType);
      
      // Wait for transaction confirmation
      const receipt = await tx.wait();
      
      return receipt.hash;
    } catch (error) {
      console.error('Error attesting document:', error);
      throw new Error('Failed to attest document on blockchain');
    }
  }

  // Verify a document exists on the blockchain
  async verifyDocument(documentHash: string): Promise<Document | null> {
    try {
      const document = await (this.contract as any).verifyDocument(documentHash);
      
      // Check if document exists (owner is not zero address)
      if (document.owner === '0x0000000000000000000000000000000000000000') {
        return null;
      }

      return {
        hash: document.hash,
        docType: document.docType,
        owner: document.owner,
        timestamp: document.timestamp,
        isVerified: document.isVerified
      };
    } catch (error) {
      console.error('Error verifying document:', error);
      return null;
    }
  }

  // Get all documents for a user
  async getUserDocuments(userAddress: string): Promise<Document[]> {
    try {
      const documentHashes = await (this.contract as any).getUserDocuments(userAddress);
      const documents: Document[] = [];

      for (const hash of documentHashes) {
        const doc = await this.verifyDocument(hash);
        if (doc) {
          documents.push(doc);
        }
      }

      return documents;
    } catch (error) {
      console.error('Error getting user documents:', error);
      return [];
    }
  }

  // Get total document count
  async getDocumentCount(): Promise<number> {
    try {
      const count = await (this.contract as any).getDocumentCount();
      return Number(count);
    } catch (error) {
      console.error('Error getting document count:', error);
      return 0;
    }
  }

  // Generate verification URL for QR code
  generateVerificationUrl(documentHash: string): string {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    return `${baseUrl}/verify/${documentHash}`;
  }

  // Parse verification URL to extract document hash
  parseVerificationUrl(url: string): string | null {
    try {
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split('/');
      if (pathParts[1] === 'verify' && pathParts[2]) {
        return pathParts[2];
      }
      return null;
    } catch {
      return null;
    }
  }
}

// Utility function to create file hash
export async function createFileHash(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

// Utility function to format document type
export function formatDocumentType(type: string): string {
  switch (type.toLowerCase()) {
    case 'id':
      return 'National ID';
    case 'passport':
      return 'Passport';
    case 'license':
      return 'Driver\'s License';
    default:
      return type;
  }
}

// Utility function to format timestamp
export function formatTimestamp(timestamp: bigint): string {
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

// Utility function to truncate address
export function truncateAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Export singleton instance
export const documentWalletService = new DocumentWalletService();