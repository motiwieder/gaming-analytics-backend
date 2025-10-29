import { __resetMocks, __setGetResponse } from '../../../__mocks__/sqlite3';
import { getPlayerTotalPurchases } from '../../../src/services/orders/order';


describe('getPlayerTotalPurchases', () => {
  beforeEach(() => {
    __resetMocks();
  });
  it('returns aggregated totals when row exists', async () => {
    __setGetResponse({ playerId: 10, totalAmount: 42.5, orderCount: 3 });
    const result = await getPlayerTotalPurchases(10);
    expect(result).toEqual({ playerId: 10, totalAmount: 42.5, orderCount: 3 });
  });

  it('returns zeros when no row found (no orders)', async () => {
    __setGetResponse(undefined);
    const result = await getPlayerTotalPurchases(7);
    expect(result).toEqual({ playerId: 7, totalAmount: 0, orderCount: 0 });
  });

  it('rejects on db error', async () => {
    __setGetResponse(undefined, new Error('db error'));
    await expect(getPlayerTotalPurchases(1)).rejects.toThrow('db error');
  });
});


