/**
 * MicroCMS APIクライアント
 * セキュリティのため、APIキーはサーバーサイドでのみ使用します
 */

import type {
  MicroCMSBlog,
  MicroCMSCategory,
  MicroCMSListResponse,
  MicroCMSGetResponse,
} from '@/types/microcms';

const MICROCMS_API_KEY = process.env.MICROCMS_API_KEY;
const MICROCMS_SERVICE_DOMAIN = process.env.MICROCMS_SERVICE_DOMAIN;

if (!MICROCMS_API_KEY) {
  throw new Error('MICROCMS_API_KEY is not defined');
}

if (!MICROCMS_SERVICE_DOMAIN) {
  throw new Error('MICROCMS_SERVICE_DOMAIN is not defined');
}

// チェック後は string 型として扱える
const API_KEY: string = MICROCMS_API_KEY;
const SERVICE_DOMAIN: string = MICROCMS_SERVICE_DOMAIN;

const API_BASE_URL = `https://${SERVICE_DOMAIN}.microcms.io/api/v1`;

/**
 * MicroCMS APIへのリクエストを送信
 */
async function fetchMicroCMS<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'X-MICROCMS-API-KEY': API_KEY,
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`MicroCMS API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * ブログ記事一覧を取得
 */
export async function getBlogList(params?: {
  limit?: number;
  offset?: number;
  filters?: string;
  orders?: string;
}): Promise<MicroCMSListResponse<MicroCMSBlog>> {
  const queryParams = new URLSearchParams();

  if (params?.limit) {
    queryParams.append('limit', params.limit.toString());
  }
  if (params?.offset) {
    queryParams.append('offset', params.offset.toString());
  }
  if (params?.filters) {
    queryParams.append('filters', params.filters);
  }
  if (params?.orders) {
    queryParams.append('orders', params.orders);
  }

  const queryString = queryParams.toString();
  const endpoint = `/blog${queryString ? `?${queryString}` : ''}`;

  return fetchMicroCMS<MicroCMSListResponse<MicroCMSBlog>>(endpoint);
}

/**
 * ブログ記事を取得（スラッグで検索）
 */
export async function getBlogBySlug(slug: string): Promise<MicroCMSGetResponse<MicroCMSBlog>> {
  const endpoint = `/blog?filters=slug[equals]${slug}`;
  const response = await fetchMicroCMS<MicroCMSListResponse<MicroCMSBlog>>(endpoint);

  if (response.contents.length === 0) {
    throw new Error(`Blog post with slug "${slug}" not found`);
  }

  return response.contents[0];
}

/**
 * ブログ記事を取得（IDで検索）
 */
export async function getBlogById(id: string): Promise<MicroCMSGetResponse<MicroCMSBlog>> {
  const endpoint = `/blog/${id}`;
  return fetchMicroCMS<MicroCMSGetResponse<MicroCMSBlog>>(endpoint);
}

/**
 * カテゴリ一覧を取得
 */
export async function getCategoryList(): Promise<MicroCMSListResponse<MicroCMSCategory>> {
  const endpoint = '/category';
  return fetchMicroCMS<MicroCMSListResponse<MicroCMSCategory>>(endpoint);
}

/**
 * カテゴリを取得（スラッグで検索）
 */
export async function getCategoryBySlug(
  slug: string
): Promise<MicroCMSGetResponse<MicroCMSCategory>> {
  const endpoint = `/category?filters=slug[equals]${slug}`;
  const response = await fetchMicroCMS<MicroCMSListResponse<MicroCMSCategory>>(endpoint);

  if (response.contents.length === 0) {
    throw new Error(`Category with slug "${slug}" not found`);
  }

  return response.contents[0];
}
