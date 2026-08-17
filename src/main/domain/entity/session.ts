class Session {
  constructor(
    public readonly id: string,
    public movieId: string,
    public roomId: string,
    public startTime: Date,
    public price: number,
    public seatsAvailable: number,
  ) {}
}

export { Session };
