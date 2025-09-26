'use client';

import { useState, useEffect } from 'react';
import { useAccount, useWalletClient, useWriteContract } from 'wagmi';
import { 
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownLink,
  WalletDropdownDisconnect
} from '@coinbase/onchainkit/wallet';
import QRCode from 'react-qr-code';
import { ethers } from 'ethers';
import CryptoJS from 'crypto-js';
import { baseSepolia } from 'wagmi/chains';
import styles from './page.module.css';
import { 
  documentWalletService, 
  createFileHash, 
  formatDocumentType, 
  formatTimestamp,
  type Document 
} from '../lib/documentWallet';

// Extended Document interface for UI
interface UIDocument extends Document {
  id: string;
  file?: File;
}
import { DOCUMENT_WALLET_ADDRESS, DOCUMENT_WALLET_ABI } from '../lib/contract';

export default function DocumentWallet() {
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();
  const { writeContract, isPending } = useWriteContract();
  const [documents, setDocuments] = useState<UIDocument[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState<string>('ID');
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);

  // Generate document hash from file
  const generateDocumentHash = async (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);
        const hash = CryptoJS.SHA256(wordArray).toString();
        resolve(hash);
      };
      reader.readAsArrayBuffer(file);
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload a valid image (JPEG, PNG) or PDF file');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      
      setSelectedFile(file);
      setError('');
    }
  };

  const attestDocument = async () => {
    if (!selectedFile || !isConnected || !address) {
      setError('Please connect wallet and select a file');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      // Generate hash of the document
      const documentHash = await generateDocumentHash(selectedFile);
      
      // Call smart contract to attest document
      writeContract({
        address: DOCUMENT_WALLET_ADDRESS as `0x${string}`,
        abi: DOCUMENT_WALLET_ABI,
        functionName: 'attestDocument',
        args: [documentHash, documentType],
        chainId: baseSepolia.id,
      });

      // Add to local state (in real app, you'd wait for transaction confirmation)
      const newDocument: UIDocument = {
        id: Date.now().toString(),
        hash: documentHash,
        docType: documentType,
        owner: address,
        timestamp: BigInt(Date.now()),
        isVerified: true,
        file: selectedFile
      };

      setDocuments(prev => [...prev, newDocument]);
      setSelectedFile(null);
      
    } catch (err) {
      console.error('Error attesting document:', err);
      setError('Failed to attest document. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const generateQRCode = (documentId: string) => {
    const verificationUrl = `${window.location.origin}/verify/${documentId}`;
    return verificationUrl;
  };

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>Document Wallet</h1>
        <p className={styles.description}>
          Secure blockchain-verified digital identity documents
        </p>

        {/* Wallet Connection */}
        <div className={styles.walletSection}>
          {isConnected ? (
            <Wallet>
              <ConnectWallet />
              <WalletDropdown>
                <WalletDropdownLink icon="wallet" href="https://keys.coinbase.com">
                  Wallet
                </WalletDropdownLink>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          ) : (
            <ConnectWallet />
          )}
        </div>

        {isConnected && (
          <>
            {/* Document Upload Section */}
            <div className={styles.uploadSection}>
              <h2>Upload Document</h2>
              
              <div className={styles.formGroup}>
                <label htmlFor="documentType">Document Type:</label>
                <select 
                  id="documentType"
                  value={documentType} 
                  onChange={(e) => setDocumentType(e.target.value)}
                  className={styles.select}
                >
                  <option value="ID">National ID</option>
                  <option value="PASSPORT">Passport</option>
                  <option value="DRIVERS_LICENSE">Driver's License</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="documentFile">Select Document:</label>
                <input
                  id="documentFile"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className={styles.fileInput}
                />
              </div>

              {selectedFile && (
                <div className={styles.filePreview}>
                  <p>Selected: {selectedFile.name}</p>
                  <p>Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              )}

              <button
                onClick={attestDocument}
                disabled={!selectedFile || isUploading || isPending}
                className={styles.button}
              >
                {isUploading || isPending ? 'Attesting...' : 'Attest Document'}
              </button>

              {error && <p className={styles.error}>{error}</p>}
            </div>

            {/* Documents List */}
            <div className={styles.documentsSection}>
              <h2>Your Documents</h2>
              {documents.length === 0 ? (
                <p>No documents uploaded yet.</p>
              ) : (
                <div className={styles.documentsList}>
                  {documents.map((doc) => (
                    <div key={doc.id} className={styles.documentCard}>
                      <div className={styles.documentInfo}>
                        <h3>{doc.docType.replace('_', ' ')}</h3>
                        <p>Hash: {doc.hash.substring(0, 16)}...</p>
                        <p>Status: {doc.isVerified ? '✅ Verified' : '❌ Not Verified'}</p>
                        <p>Date: {new Date(Number(doc.timestamp)).toLocaleDateString()}</p>
                      </div>
                      
                      <div className={styles.documentActions}>
                        <button
                          onClick={() => setSelectedDocumentId(selectedDocumentId === doc.id ? null : doc.id)}
                          className={styles.qrButton}
                        >
                          {selectedDocumentId === doc.id ? 'Hide QR' : 'Show QR'}
                        </button>
                      </div>

                      {selectedDocumentId === doc.id && (
                        <div className={styles.qrSection}>
                          <h4>Verification QR Code</h4>
                          <div className={styles.qrCode}>
                            <QRCode
                              size={200}
                              value={generateQRCode(doc.id)}
                              viewBox="0 0 256 256"
                            />
                          </div>
                          <p className={styles.qrInstructions}>
                            Scan this QR code to verify the document authenticity
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
