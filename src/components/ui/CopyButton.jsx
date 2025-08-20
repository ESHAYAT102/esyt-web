import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CopyButton({ text, className = "" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {}
  };

  return (
    <div className={`relative ${className}`}>
      <motion.button
        type="button"
        onClick={handleCopy}
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        className="code inline-flex items-center gap-1 rounded-md bg-[#0f172a] text-[#BFDBFE] px-2 py-1 border border-[#1f354f] hover:bg-[#0b1222] transition-colors duration-200"
        aria-label="Copy to clipboard"
      >
        <svg viewBox="0 0 6.35 6.35" height="14" width="14" aria-hidden>
          <g>
            <path
              fill="currentColor"
              d="M2.43.265c-.3 0-.548.236-.573.53h-.328a.74.74 0 0 0-.735.734v3.822a.74.74 0 0 0 .735.734H4.82a.74.74 0 0 0 .735-.734V1.529a.74.74 0 0 0-.735-.735h-.328a.58.58 0 0 0-.573-.53zm0 .529h1.49c.032 0 .049.017.049.049v.431c0 .032-.017.049-.049.049H2.43c-.032 0-.05-.017-.05-.049V.843c0-.032.018-.05.05-.05zm-.901.53h.328c.026.292.274.528.573.528h1.49a.58.58 0 0 0 .573-.529h.328a.2.2 0 0 1 .206.206v3.822a.2.2 0 0 1-.206.205H1.53a.2.2 0 0 1-.206-.205V1.529a.2.2 0 0 1 .206-.206z"
            ></path>
          </g>
        </svg>
        <span className="text-xs">Copy</span>
      </motion.button>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute -top-8 right-0 text-xs bg-[#BFDBFE20] text-[#BFDBFE] px-2 py-1 rounded border border-[#1f354f] backdrop-blur-md"
          >
            Copied!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
