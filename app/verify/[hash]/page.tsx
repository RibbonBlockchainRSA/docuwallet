'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { documentWalletService, formatDocumentType, formatTimestamp, type Document } from '../../../lib/documentWallet';
import styles from './verify.module.css';

export default function VerifyDocument() {
  const params = useParams();
  const documentHash = params.hash as string;
  const [document, setDocument] = useState<Document | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (documentHash) {
      verifyDocument();
    }
  }, [documentHash]);

  const verifyDocument = async () => {
    setIsLoading(true);
    setError('');

    try {
      const doc = await documentWalletService.verifyDocument(documentHash);
      
      if (doc) {
        setDocument(doc);
      } else {
        setError('Document not found on blockchain or invalid hash');
      }
    } catch (err) {
      console.error('Verification error:', err);
      setError('Failed to verify document on blockchain');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <h2>Verifying Document...</h2>
            <p>Checking blockchain for document authenticity</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.error}>
            <div className={styles.errorIcon}>❌</div>
            <h2>Verification Failed</h2>
            <p>{error}</p>
            <button 
              onClick={verifyDocument}
              className={styles.retryButton}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>🔍</div>
            <h2>Document Not Found</h2>
            <p>This document hash does not exist on the blockchain or has not been verified.</p>
            <div className={styles.hashInfo}>
              <p><strong>Searched Hash:</strong></p>
              <code className={styles.hash}>{documentHash}</code>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <div className={styles.verified}>
          <div className={styles.verifiedIcon}>✅</div>
          <h1>Document Verified</h1>
          <p>This document has been successfully verified on the Base Sepolia blockchain</p>
        </div>

        <div className={styles.documentDetails}>
          <h2>Document Information</h2>
          
          <div className={styles.detailRow}>
            <span className={styles.label}>Document Type:</span>
            <span className={styles.value}>{formatDocumentType(document.docType)}</span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Document Hash:</span>
            <div className={styles.hashContainer}>
              <code className={styles.hash}>{document.hash}</code>
              <button 
                onClick={() => copyToClipboard(document.hash)}
                className={styles.copyButton}
                title="Copy hash"
              >
                📋
              </button>
            </div>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Owner Address:</span>
            <div className={styles.hashContainer}>
              <code className={styles.hash}>{document.owner}</code>
              <button 
                onClick={() => copyToClipboard(document.owner)}
                className={styles.copyButton}
                title="Copy address"
              >
                📋
              </button>
            </div>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Attestation Date:</span>
            <span className={styles.value}>{formatTimestamp(document.timestamp)}</span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Verification Status:</span>
            <span className={`${styles.value} ${styles.verified}`}>
              ✅ Verified on Blockchain
            </span>
          </div>
        </div>

        <div className={styles.blockchainInfo}>
          <h3>Blockchain Details</h3>
          <div className={styles.detailRow}>
            <span className={styles.label}>Network:</span>
            <span className={styles.value}>Base Sepolia Testnet</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Chain ID:</span>
            <span className={styles.value}>84532</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button 
            onClick={() => window.location.href = '/'}
            className={styles.homeButton}
          >
            Go to Document Wallet
          </button>
          <button 
            onClick={verifyDocument}
            className={styles.refreshButton}
          >
            Refresh Verification
          </button>
        </div>

        <div className={styles.disclaimer}>
          <p>
            <strong>Note:</strong> This verification confirms that the document hash exists on the Base Sepolia blockchain 
            and was attested by the specified owner address. It does not verify the actual content or authenticity 
            of the original document.
          </p>
        </div>
      </div>
    </div>
  );
}