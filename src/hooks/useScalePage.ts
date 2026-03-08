import { useEffect, useState } from 'react';

interface ScaleOptions {
  width: number;
  height: number;
}

export function useScalePage(options: ScaleOptions = { width: 1920, height: 1080 }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const { clientWidth, clientHeight } = document.body;
      const ratioX = clientWidth / options.width;
      const ratioY = clientHeight / options.height;
      
      // Select the smaller ratio to ensure the content fully fits in the viewport
      const currentScale = Math.min(ratioX, ratioY);
      setScale(currentScale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [options.width, options.height]);

  return scale;
}
