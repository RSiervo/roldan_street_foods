
import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackUrl: string;
  imgClassName?: string;
}

const SafeImage: React.FC<SafeImageProps> = ({ src, fallbackUrl, alt, className, imgClassName = "", ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleError = () => {
    if (!hasError) {
      setImgSrc(fallbackUrl);
      setHasError(true);
      // We don't set isLoading(false) here because the fallback image 
      // will trigger onLoad when it finishes loading.
    } else {
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 animate-shimmer z-10" />
      )}
      <img
        {...props}
        src={imgSrc}
        alt={alt}
        className={`w-full h-full transition-all duration-700 ${imgClassName} ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        onError={handleError}
        onLoad={handleLoad}
      />
    </div>
  );
};

export default SafeImage;
