import { BankAccount } from "./BankAccount";

export class Bank {
  private accounts = new Map<string, BankAccount>();

  openAccount(account: BankAccount): void {
    this.accounts.set(account.accountNumber, account);
  }

  transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const from = this.getAccount(fromNo);
    const to = this.getAccount(toNo);
    from.withdraw(amount, pin);
    try {
      to.deposit(amount);
    } catch (e) {
      from.deposit(amount);
      throw e;
    }
  }

  getTotalDeposits(): number {
    let total = 0;
    for (const a of this.accounts.values()) total += a.getBalance();
    return total;
  }

  private getAccount(no: string): BankAccount {
    const a = this.accounts.get(no);
    if (!a) throw new Error(`Account ${no} not found`);
    return a;
  }
}
