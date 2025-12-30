/**
 * ユーティリティ関数のテスト
 */

import { formatDate, getRelativeTime } from './utils';

describe('formatDate', () => {
  it('日付を長い形式でフォーマットする', () => {
    const date = new Date('2024-01-01');
    const result = formatDate(date, 'long');
    expect(result).toContain('2024');
    expect(result).toContain('1');
  });

  it('日付を短い形式でフォーマットする', () => {
    const date = new Date('2024-01-01');
    const result = formatDate(date, 'short');
    expect(result).toContain('2024');
  });

  it('文字列の日付をフォーマットする', () => {
    const result = formatDate('2024-01-01', 'long');
    expect(result).toContain('2024');
  });
});

describe('getRelativeTime', () => {
  it('今日の日付に対して「今日」を返す', () => {
    const today = new Date();
    const result = getRelativeTime(today);
    expect(result).toBe('今日');
  });

  it('昨日の日付に対して「昨日」を返す', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const result = getRelativeTime(yesterday);
    expect(result).toBe('昨日');
  });

  it('数日前の日付に対して「X日前」を返す', () => {
    const threeDaysAgo = new Date();
    threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
    const result = getRelativeTime(threeDaysAgo);
    expect(result).toBe('3日前');
  });
});

