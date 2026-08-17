class Customer {
  constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public createdAt: Date = new Date()
  ) {}
}
  
export { Customer };