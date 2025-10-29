import { playerExists, getActivePlayersCount } from '../../../src/services/players/player';
import { __setGetResponse, __resetMocks } from '../../../__mocks__/sqlite3';

describe('player service', () => {
  
  beforeEach(() => {
    __resetMocks();
  });

  describe('playerExists', () => {  
    it('returns true when count > 0', async () => {
      __setGetResponse({ count: 2 });
      await expect(playerExists(1)).resolves.toBe(true);
    });

    it('returns false when count = 0', async () => {
      __setGetResponse({ count: 0 });
      await expect(playerExists(1)).resolves.toBe(false);
    });

    it('rejects on db error', async () => {
      __setGetResponse(undefined, new Error('db error'));
      await expect(playerExists(1)).rejects.toThrow('db error');
    });
  });

  describe('getActivePlayersCount', () => {
    it('returns the count value', async () => {
      __setGetResponse({ count: 5 });
      await expect(getActivePlayersCount()).resolves.toBe(5);
    });

    it('rejects on db error', async () => {
      __setGetResponse(undefined, new Error('db error'));
      await expect(getActivePlayersCount()).rejects.toThrow('db error');
    });
  });
});