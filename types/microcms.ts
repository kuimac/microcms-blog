/**
 * MicroCMSの型定義
 */

export type MicroCMSImage = {
  url: string;
  width: number;
  height: number;
};

export type MicroCMSCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
};

export type MicroCMSBlog = {
  id: string;
  title: string;
  slug: string;
  content: string;
  description?: string;
  thumbnail?: MicroCMSImage;
  category?: MicroCMSCategory;
  publishedAt: string;
  updatedAt: string;
  revisedAt: string;
};

export type MicroCMSListResponse<T> = {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
};

export type MicroCMSGetResponse<T> = T;

