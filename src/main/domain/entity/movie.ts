class Movie {
  constructor(
    public readonly id: string,
    public title: string,
    public durationMinutes: number,
    public genre: string,
    public ageRating: string,
    public createdAt: Date = new Date(),
  ) {}
}

export { Movie };
