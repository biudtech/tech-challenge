import { describe, expect, it } from 'vitest';
import { formatStatus, getStatusSummary, listTransactions } from './index';

describe('dashboard', () => {
  it('formats status to uppercase', () => {
    expect(formatStatus('pending')).toBe('PENDING');
  });

  it('returns list metadata for the dashboard', () => {
    const result = listTransactions([{ id: '1', status: 'pending' }]);

    expect(result.total).toBe(1);
    expect(result.items[0].status).toBe('pending');
  });

  it('summarizes transaction status counts for the dashboard', () => {
    const summary = getStatusSummary([
      { id: '1', status: 'pending' },
      { id: '2', status: 'approved' },
      { id: '3', status: 'pending' },
      { id: '4', status: 'rejected' },
    ]);

    expect(summary).toEqual({
      pending: 2,
      approved: 1,
      rejected: 1,
    });
  });
});
