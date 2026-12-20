import { Bank } from "./models/Bank";
import { SavingsAccount } from "./models/SavingsAccount";
import { CurrentAccount } from "./models/CurrentAccount";
import { InsufficientFundsError } from "./errors/InsufficientFundsError";
import { InvalidAmountError } from "./errors/InvalidAmountError";

const fmt = (n: number): string => n.toLocaleString("en-US");

function handle(e: unknown): void {
  if (e instanceof InsufficientFundsError) {
    console.log(`InsufficientFunds: ${e.message}`);
  } else if (e instanceof InvalidAmountError) {
    console.log(`InvalidAmount: ${e.message}`);
  } else if (e instanceof Error) {
    console.log(`Error: ${e.message}`);
  }
}

const bank = new Bank();
const sara = new SavingsAccount("Sara", 10000, "1111", 0.12);
const omar = new CurrentAccount("Omar", 2000, "2222", 5000);
bank.openAccount(sara);
bank.openAccount(omar);
console.log(`Opened ${sara.accountNumber} for Sara (Savings, ${fmt(10000)} EGP)`);
console.log(`Opened ${omar.accountNumber} for Omar (Current, ${fmt(2000)} EGP, overdraft ${fmt(5000)})`);

try {
  bank.transfer(sara.accountNumber, omar.accountNumber, 1500, "1111");
  console.log(`Transfer ${fmt(1500)} EGP ${sara.accountNumber} -> ${omar.accountNumber}: done`);
} catch (e) {
  handle(e);
}

try {
  omar.withdraw(6000, "2222");
  console.log(`Omar withdrew ${fmt(6000)} EGP -> balance ${fmt(omar.getBalance())} EGP`);
  omar.withdraw(4000, "2222");
} catch (e) {
  handle(e);
}

try {
  sara.deposit(-50);
} catch (e) {
  handle(e);
}

try {
  sara.withdraw(100, "0000");
} catch (e) {
  handle(e);
}

console.log(`Sara monthly interest added: ${Math.round(sara.addMonthlyInterest())} EGP`);
console.log(`Total deposits: ${fmt(bank.getTotalDeposits())} EGP`);
