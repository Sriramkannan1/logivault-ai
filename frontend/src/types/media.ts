export interface MediaAsset {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  url: string;

  assetType:
    | "logo"
    | "hero"
    | "thumbnail"
    | "screenshot"
    | "diagram"
    | "document"
    | "other";

  productId?: string;
  folderId?: string;

  width?: number;
  height?: number;

  uploadedBy?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface MediaReference {
  mediaId: string;
  url: string;
}
