export interface Order {
    id: string;
    playerId: string;      // FK to Player.id
    itemId: string;        // FK to Item.id
    quantity: number;
    totalAmount: number;   // price * quantity
    timestamp: Date;
  }

  