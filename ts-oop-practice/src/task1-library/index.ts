import { Book } from "./models/Book";
import { Member } from "./models/Member";
import { Library } from "./models/Library";

const library = new Library();

const b1 = new Book("Clean Code", "Robert Martin", 2008, "9780132350884");
const b2 = new Book("The Pragmatic Programmer", "Andrew Hunt", 1999);
const b3 = new Book("Refactoring", "Martin Fowler", 1999);
const b4 = new Book("Design Patterns", "Erich Gamma", 1994);
[b1, b2, b3, b4].forEach((b) => library.addBook(b));

const ahmed = new Member("Ahmed");
const sara = new Member("Sara");
library.addMember(ahmed);
library.addMember(sara);

function run(action: () => void): void {
  try {
    action();
  } catch (e) {
    if (e instanceof Error) console.log(`Error: ${e.message}`);
  }
}

console.log(b1.describe());
run(() => {
  library.borrowBook(ahmed.memberId, b1.id);
  console.log(`Ahmed borrowed "${b1.title}"`);
});
run(() => {
  library.borrowBook(ahmed.memberId, b2.id);
  console.log(`Ahmed borrowed "${b2.title}"`);
});
run(() => {
  library.borrowBook(ahmed.memberId, b3.id);
  console.log(`Ahmed borrowed "${b3.title}"`);
});
run(() => library.borrowBook(ahmed.memberId, b4.id));
run(() => {
  library.returnBook(ahmed.memberId, b3.id);
  console.log(`Ahmed returned "${b3.title}"`);
});
run(() => {
  b1.year = 3000;
});

console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);
