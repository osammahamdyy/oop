import { BankAccount } from "./BankAccount";
import { InsufficientFundsError } from "../errors/InsufficientFundsError";

export class CurrentAccount extends BankAccount {
  constructor(owner: string, initialBalance: number, pin: string, private overdraftLimit = 5000) {
    super(owner, initialBalance, pin);
  }

  override withdraw(amount: number, pin: string): void {
    this.checkAmount(amount);
    this.checkPin(pin);
    const available = this.balance + this.overdraftLimit;
    if (amount > available) {
      throw new InsufficientFundsError(amount, available);
    }
    this.balance -= amount;
    this.log(`Withdraw ${amount} (overdraft allowed)`);
  }
}
