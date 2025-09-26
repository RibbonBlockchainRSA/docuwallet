"use client";
import { sdk } from '@farcaster/miniapp-sdk';
import { minikitConfig } from "../../minikit.config";
import styles from "./page.module.css";

export default function Success() {
  const handleShare = async () => {
    try {
      const text = `Just saved my tasks to the blockchain with ${minikitConfig.frame.name.toUpperCase()}! 🔗✅ Decentralized task management is the future! `;
      
      const result = await sdk.actions.composeCast({
        text: text,
        embeds: [process.env.NEXT_PUBLIC_URL || ""]
      });

      // result.cast can be null if user cancels
      if (result?.cast) {
        console.log("Cast created successfully:", result.cast.hash);
        if (result.cast.channelKey) {
          console.log("Posted to channel:", result.cast.channelKey);
        }
      } else {
        console.log("User cancelled the cast");
      }
    } catch (error) {
      console.error("Error sharing cast:", error);
    }
  };

  return (
    <div className={styles.container}>
      <button className={styles.closeButton} type="button">
        ✕
      </button>
      
      <div className={styles.content}>
        <div className={styles.successMessage}>
          <div className={styles.checkmark}>
            <div className={styles.checkmarkCircle}>
              <div className={styles.checkmarkStem}></div>
              <div className={styles.checkmarkKick}></div>
            </div>
          </div>
          
          <h1 className={styles.title}>Tasks Saved to Blockchain! 🔗</h1>
          
          <p className={styles.subtitle}>
            Your checklist has been permanently stored on the blockchain!<br />
            Your tasks are now immutable and verifiable forever.
          </p>

          <button onClick={handleShare} className={styles.shareButton}>
            SHARE
          </button>
        </div>
      </div>
    </div>
  );
}
