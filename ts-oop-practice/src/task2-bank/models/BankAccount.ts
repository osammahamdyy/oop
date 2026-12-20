import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";

export interface Account {
  readonly accountNumber: string;
  deposit(amount: number): void;
  withdraw(amount: number, pin: string): void;
}

export class BankAccount implements Account {
  private static counter = 1001;

  readonly accountNumber: string;
  protected balance: number;
  #pin: string;
  private transactions: string[] = [];
  public nickname?: string;

  constructor(public owner: string, initialBalance: number, pin: string) {
    this.accountNumber = "EG-" + BankAccount.counter++;
    this.balance = initialBalance;
    this.#pin = pin;
    this.log(`Opened with ${initialBalance}`);
  }

  verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  get history(): readonly string[] {
    return this.transactions;
  }

  getBalance(): number {
    return this.balance;
  }

  deposit(amount: number): void {
    this.checkAmount(amount);
    this.balance += amount;
    this.log(`Deposit ${amount}`);
  }

  withdraw(amount: number, pin: string): void {
    this.checkAmount(amount);
    this.checkPin(pin);
    if (amount > this.balance) {
      throw new InsufficientFundsError(amount, this.balance);
    }
    this.balance -= amount;
    this.log(`Withdraw ${amount}`);
  }

  protected log(message: string): void {
    this.transactions.push(`[${this.accountNumber}] ${message}`);
  }

  protected checkAmount(amount: number): void {
    if (amount <= 0) throw new InvalidAmountError(amount);
  }

  protected checkPin(pin: string): void {
    if (!this.verifyPin(pin)) throw new Error("Incorrect PIN");
  }
}
