import { Book } from "./Book";

export class Member {
  static readonly MAX_BOOKS = 3;
  private static nextId = 1;

  readonly memberId: number;
  private borrowed: Book[] = [];

  constructor(public name: string) {
    this.memberId = Member.nextId++;
  }

  get borrowedCount(): number {
    return this.borrowed.length;
  }

  borrow(book: Book): void {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }
    book.markBorrowed();
    this.borrowed.push(book);
  }

  giveBack(book: Book): void {
    if (!this.borrowed.includes(book)) {
      throw new Error(`${this.name} did not borrow "${book.title}"`);
    }
    book.markReturned();
    this.borrowed = this.borrowed.filter((b) => b !== book);
  }
}
