class Ticket {
  constructor(
    public readonly id: string,
    public sessionId: string,
    public customerId: string,
    public seatNumber: string,
    public purchasedAt: Date = new Date(),
  ) {}
}

export { Ticket };
