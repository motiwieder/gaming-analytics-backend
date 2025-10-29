import { __resetMocks, __setAllResponse } from '../../../__mocks__/sqlite3';
import { getTopKillers } from '../../../src/services/killes/kill';

describe('getTopKillers', () => {
  beforeEach(() => {
    __resetMocks();
  });

  it('returns mapped results from rows', async () => {
    __setAllResponse([
      { playerId: 2, killCount: 5 },
      { playerId: 1, killCount: 3 }
    ]);

    const result = await getTopKillers(2);
    expect(result).toEqual([
      { playerId: 2, killCount: 5 },
      { playerId: 1, killCount: 3 }
    ]);
  });

  it('returns empty array when no rows', async () => {
    __setAllResponse([]);
    const result = await getTopKillers(3);
    expect(result).toEqual([]);
  });

  it('rejects on db error', async () => {
    __setAllResponse(undefined, new Error('db error'));
    await expect(getTopKillers(1)).rejects.toThrow('db error');
  });
});


