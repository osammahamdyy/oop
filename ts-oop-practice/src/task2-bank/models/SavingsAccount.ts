import { BankAccount } from "./BankAccount";

export class SavingsAccount extends BankAccount {
  private static readonly MAX_WITHDRAWALS = 3;
  private withdrawalsThisMonth = 0;

  constructor(owner: string, initialBalance: number, pin: string, private interestRate: number) {
    super(owner, initialBalance, pin);
  }

  addMonthlyInterest(): number {
    const interest = (this.balance * this.interestRate) / 12;
    this.balance += interest;
    this.log(`Interest ${interest}`);
    return interest;
  }

  override withdraw(amount: number, pin: string): void {
    if (this.withdrawalsThisMonth >= SavingsAccount.MAX_WITHDRAWALS) {
      throw new Error(`Max ${SavingsAccount.MAX_WITHDRAWALS} withdrawals per month`);
    }
    super.withdraw(amount, pin);
    this.withdrawalsThisMonth++;
  }
}
