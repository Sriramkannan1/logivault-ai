import type { MediaAsset } from '../types/media';

// Mock data for local UI development without Apps Script connection
let mockMedia: MediaAsset[] = [];

export const mediaService = {
  async getAssets(token: string): Promise<MediaAsset[]> {
    if (import.meta.env.MODE === 'development' && import.meta.env.VITE_USE_MOCK_API === 'true') {
      return [...mockMedia];
    }
    
    const url = import.meta.env.VITE_LOGIVAULT_API_URL;
    const response = await fetch(`${url}?action=adminMedia&token=${token}`);
    const result = await response.json();
    
    if (result.status === 'success') {
      return result.data;
    }
    throw new Error(result.message || 'Failed to fetch media assets');
  },

  async uploadAsset(token: string, file: File, metadata: Partial<MediaAsset>): Promise<MediaAsset> {
    if (import.meta.env.MODE === 'development' && import.meta.env.VITE_USE_MOCK_API === 'true') {
      return new Promise((resolve) => {
        setTimeout(() => {
          const newAsset: MediaAsset = {
            id: crypto.randomUUID(),
            name: file.name,
            mimeType: file.type,
            size: file.size,
            url: URL.createObjectURL(file), // Local object URL for preview
            assetType: metadata.assetType || 'other',
            productId: metadata.productId,
            createdAt: new Date().toISOString(),
          };
          mockMedia = [newAsset, ...mockMedia];
          resolve(newAsset);
        }, 1500); // Simulate upload delay
      });
    }

    const base64Data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]); // Remove data URL prefix
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const url = import.meta.env.VITE_LOGIVAULT_API_URL;
    const response = await fetch(`${url}?action=uploadMedia&token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        name: file.name,
        mimeType: file.type,
        size: file.size,
        data: base64Data,
        ...metadata
      })
    });
    
    const result = await response.json();
    if (result.status === 'success') {
      return result.data;
    }
    throw new Error(result.message || 'Failed to upload asset');
  },

  async deleteAsset(token: string, id: string): Promise<void> {
    if (import.meta.env.MODE === 'development' && import.meta.env.VITE_USE_MOCK_API === 'true') {
      mockMedia = mockMedia.filter(m => m.id !== id);
      return;
    }

    const url = import.meta.env.VITE_LOGIVAULT_API_URL;
    const response = await fetch(`${url}?action=deleteMedia&token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ id })
    });
    
    const result = await response.json();
    if (result.status !== 'success') {
      throw new Error(result.message || 'Failed to delete asset');
    }
  }
};
