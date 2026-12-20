import { LibraryItem } from "./LibraryItem";

export class Book implements LibraryItem {
  private static nextId = 1;
  private static total = 0;

  readonly id: number;
  private _year = 0;
  private _isBorrowed = false;

  constructor(
    public title: string,
    public author: string,
    year: number,
    public isbn?: string
  ) {
    this.id = Book.nextId++;
    this.year = year;
    Book.total++;
  }

  get year(): number {
    return this._year;
  }

  set year(value: number) {
    if (value > new Date().getFullYear() || value < 1450) {
      throw new Error(`Invalid year: ${value}`);
    }
    this._year = value;
  }

  get isAvailable(): boolean {
    return !this._isBorrowed;
  }

  markBorrowed(): void {
    if (this._isBorrowed) throw new Error(`"${this.title}" is already borrowed`);
    this._isBorrowed = true;
  }

  markReturned(): void {
    if (!this._isBorrowed) throw new Error(`"${this.title}" is not borrowed`);
    this._isBorrowed = false;
  }

  describe(): string {
    const status = this.isAvailable ? "available" : "borrowed";
    return `#${this.id} ${this.title} by ${this.author} (${this._year}) – ${status}`;
  }

  static getTotalBooks(): number {
    return Book.total;
  }
}
