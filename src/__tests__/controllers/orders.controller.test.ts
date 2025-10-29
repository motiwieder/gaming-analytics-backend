import { OrderController } from '../../../src/controllers/orders';

jest.mock('../../../src/services/orders/order', () => ({
  getPlayerTotalPurchases: jest.fn()
}));

jest.mock('../../../src/services/players/player', () => ({
  playerExists: jest.fn()
}));

import { getPlayerTotalPurchases } from '../../../src/services/orders/order';
import { playerExists } from '../../../src/services/players/player';

const createRes = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('OrderController.getPlayerTotalPurchases', () => {
  it('returns 400 for invalid playerId', async () => {
    const req: any = { params: { playerId: 'abc' } };
    const res = createRes();
    await OrderController.getPlayerTotalPurchases(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('returns 404 when player does not exist', async () => {
    (playerExists as jest.Mock).mockResolvedValueOnce(false);
    const req: any = { params: { playerId: '12' } };
    const res = createRes();
    await OrderController.getPlayerTotalPurchases(req, res);
    expect(playerExists).toHaveBeenCalledWith(12);
    expect(res.status).toHaveBeenCalledWith(404);
  });

  it('returns 400 for zero playerId', async () => {
    const req: any = { params: { playerId: '0' } };
    const res = createRes();
    await OrderController.getPlayerTotalPurchases(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('returns 400 for negative playerId', async () => {
    const req: any = { params: { playerId: '-2' } };
    const res = createRes();
    await OrderController.getPlayerTotalPurchases(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('returns 200 with data when player exists', async () => {
    (playerExists as jest.Mock).mockResolvedValueOnce(true);
    (getPlayerTotalPurchases as jest.Mock).mockResolvedValueOnce({ playerId: 12, totalAmount: 15.5, orderCount: 2 });

    const req: any = { params: { playerId: '12' } };
    const res = createRes();
    await OrderController.getPlayerTotalPurchases(req, res);

    expect(getPlayerTotalPurchases).toHaveBeenCalledWith(12);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: { playerId: 12, totalAmount: 15.5, orderCount: 2 } });
  });

  it('returns 500 when service throws', async () => {
    (playerExists as jest.Mock).mockResolvedValueOnce(true);
    (getPlayerTotalPurchases as jest.Mock).mockRejectedValueOnce(new Error('boom'));
    const req: any = { params: { playerId: '9' } };
    const res = createRes();
    await OrderController.getPlayerTotalPurchases(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
  });
});


