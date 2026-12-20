export class InvalidAmountError extends Error {
  constructor(public readonly amount: number) {
    super(`Invalid amount: ${amount}. Must be greater than 0`);
    this.name = "InvalidAmountError";
  }
}
