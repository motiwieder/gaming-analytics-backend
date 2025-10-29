type AllCallback = (err: Error | null, rows?: any[]) => void;
type GetCallback = (err: Error | null, row?: any) => void;

let mockAllError: Error | null = null;
let mockAllRows: any[] | undefined = undefined;
let mockGetError: Error | null = null;
let mockGetRow: any | undefined = undefined;

export function __setAllResponse(rows: any[] | undefined, err: Error | null = null) {
  mockAllRows = rows;
  mockAllError = err;
}

export function __setGetResponse(row: any | undefined, err: Error | null = null) {
  mockGetRow = row;
  mockGetError = err;
}

export function __resetMocks() {
  mockAllRows = undefined;
  mockAllError = null;
  mockGetRow = undefined;
  mockGetError = null;
}

class MockDatabase {
  constructor(_filename: string, cb?: (err?: Error | null) => void) {
    if (cb) {
      setImmediate(() => cb(null));
    }
  }

  all(_query: string, _params: any[], cb: AllCallback) {
    setImmediate(() => {
      if (mockAllError) {
        cb(mockAllError);
      } else {
        cb(null, mockAllRows ?? []);
      }
    });
  }

  get(_query: string, _params: any[], cb: GetCallback) {
    setImmediate(() => {
      if (mockGetError) {
        cb(mockGetError);
      } else {
        cb(null, mockGetRow);
      }
    });
  }

  close() {}
}
export default {
  Database: MockDatabase
};

export { MockDatabase as Database };