
import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';

interface ShareButtonProps {
  title?: string;
  text?: string;
  url?: string;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ title, text, url, className = "" }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Construct the absolute URL
    let shareUrl = url || window.location.href;
    
    try {
      // This handles relative paths and ensures we have a full absolute URL
      // It uses window.location.origin as the base.
      shareUrl = new URL(shareUrl, window.location.origin).href;
    } catch (err) {
      console.warn('Could not construct valid URL for sharing:', err);
      // If we can't parse it, we'll try to use the raw value or window.location.href
      shareUrl = window.location.href;
    }

    // Prepare data for the Share API
    const shareData: ShareData = {
      title: title || "Roldan's Streetfoods",
      text: text || "Check out these authentic Filipino street food favorites!",
      url: shareUrl
    };

    // Native share is strict about URL schemes (typically requires http or https).
    // In local development or sandboxed environments (like iframes), window.location.href 
    // might be a non-standard scheme like 'blob:' or 'about:', which causes "Invalid URL".
    const isShareableUrl = shareUrl.startsWith('http');

    if (navigator.share && isShareableUrl) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // 'AbortError' means the user cancelled the share dialog, which is normal.
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
          // If native share fails for any reason (e.g. system restriction), fall back to clipboard
          copyToClipboard(shareUrl);
        }
      }
    } else {
      // Fallback for browsers that don't support Web Share API or for non-http URLs
      copyToClipboard(shareUrl);
    }
  };

  return (
    <button
      onClick={handleShare}
      className={`p-2 rounded-full backdrop-blur-md bg-black/30 hover:bg-street-red text-white transition-all transform hover:scale-110 active:scale-90 flex items-center justify-center border border-white/10 ${className}`}
      title="Share"
    >
      {copied ? <Check size={18} className="text-green-400" /> : <Share2 size={18} />}
    </button>
  );
};

export default ShareButton;
