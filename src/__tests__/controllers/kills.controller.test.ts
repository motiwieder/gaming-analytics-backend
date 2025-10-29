import { KillController } from '../../../src/controllers/kills';
import { getTopKillers } from '../../../src/services/killes/kill';

jest.mock('../../../src/services/killes/kill', () => ({
  getTopKillers: jest.fn()
}));


const createRes = () => {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe('KillController.getTopKillers', () => {
  it('returns 400 for invalid limit', async () => {
    const req: any = { params: { limit: 'abc' } };
    const res = createRes();

    await KillController.getTopKillers(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ success: false })
    );
  });

  it('returns 200 with data for valid limit', async () => {
    (getTopKillers as jest.Mock).mockResolvedValueOnce([
      { playerId: 3, killCount: 9 }
    ]);

    const req: any = { params: { limit: '1' } };
    const res = createRes();

    await KillController.getTopKillers(req, res);
    expect(getTopKillers).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ success: true, data: [ { playerId: 3, killCount: 9 } ] });
  });

  it('returns 400 for zero limit', async () => {
    const req: any = { params: { limit: '0' } };
    const res = createRes();
    await KillController.getTopKillers(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('returns 400 for negative limit', async () => {
    const req: any = { params: { limit: '-3' } };
    const res = createRes();
    await KillController.getTopKillers(req, res);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('returns 500 when service throws', async () => {
    (getTopKillers as jest.Mock).mockRejectedValueOnce(new Error('boom'));
    const req: any = { params: { limit: '5' } };
    const res = createRes();

    await KillController.getTopKillers(req, res);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ success: false })
    );
  });
});


