export interface Kill {
    id: string;
    playerId: string;      // FK to Player.id (the killer)
    victimId?: string;     // optional FK to Player.id (the victim)
    timestamp: Date;
  }
  