import { useCallback, useState } from 'react';
import { UPLOAD_CONFIG } from '@/constants/api';

interface CompressionResult {
  file: File;
  originalSize: number;
  compressedSize: number;
  savings: number;
}

interface UseImageCompressionReturn {
  compress: (file: File) => Promise<CompressionResult>;
  isCompressing: boolean;
}

/**
 * Client-side image compression hook.
 * Uses canvas API to resize and compress images before upload.
 */
export function useImageCompression(): UseImageCompressionReturn {
  const [isCompressing, setIsCompressing] = useState(false);

  const compress = useCallback(async (file: File): Promise<CompressionResult> => {
    setIsCompressing(true);

    try {
      const originalSize = file.size;

      // Skip compression if already under target
      if (originalSize <= UPLOAD_CONFIG.COMPRESSION_TARGET) {
        return {
          file,
          originalSize,
          compressedSize: originalSize,
          savings: 0,
        };
      }

      const bitmap = await createImageBitmap(file);
      const { width, height } = bitmap;

      // Calculate new dimensions
      let newWidth = width;
      let newHeight = height;
      const maxDim = UPLOAD_CONFIG.MAX_DIMENSION;

      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        newWidth = Math.round(width * ratio);
        newHeight = Math.round(height * ratio);
      }

      // Draw to canvas
      const canvas = new OffscreenCanvas(newWidth, newHeight);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      ctx.drawImage(bitmap, 0, 0, newWidth, newHeight);
      bitmap.close();

      // Compress to WebP or JPEG
      let quality = 0.85;
      let blob = await canvas.convertToBlob({ type: 'image/webp', quality });

      // Reduce quality if still too large
      while (blob.size > UPLOAD_CONFIG.COMPRESSION_TARGET && quality > 0.3) {
        quality -= 0.1;
        blob = await canvas.convertToBlob({ type: 'image/webp', quality });
      }

      const compressedFile = new File([blob], file.name.replace(/\.[^.]+$/, '.webp'), {
        type: 'image/webp',
        lastModified: Date.now(),
      });

      return {
        file: compressedFile,
        originalSize,
        compressedSize: compressedFile.size,
        savings: Math.round(((originalSize - compressedFile.size) / originalSize) * 100),
      };
    } finally {
      setIsCompressing(false);
    }
  }, []);

  return { compress, isCompressing };
}
