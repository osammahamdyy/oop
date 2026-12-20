import { Book } from "./Book";
import { Member } from "./Member";

export class Library {
  private books: Book[] = [];
  private members: Member[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  addMember(member: Member): void {
    this.members.push(member);
  }

  borrowBook(memberId: number, bookId: number): void {
    this.findMember(memberId).borrow(this.findBook(bookId));
  }

  returnBook(memberId: number, bookId: number): void {
    this.findMember(memberId).giveBack(this.findBook(bookId));
  }

  listAvailable(): Book[] {
    return this.books.filter((b) => b.isAvailable);
  }

  private findMember(id: number): Member {
    const m = this.members.find((x) => x.memberId === id);
    if (!m) throw new Error(`Member ${id} not found`);
    return m;
  }

  private findBook(id: number): Book {
    const b = this.books.find((x) => x.id === id);
    if (!b) throw new Error(`Book ${id} not found`);
    return b;
  }
}
