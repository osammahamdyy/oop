import { Entity } from "./interfaces";

export class Repository<T extends Entity> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  remove(id: number): void {
    this.items = this.items.filter((i) => i.id !== id);
  }

  getAll(): T[] {
    return [...this.items];
  }

  filter(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  find(id: number): T | undefined;
  find(predicate: (item: T) => boolean): T | undefined;
  find(arg: number | ((item: T) => boolean)): T | undefined {
    if (typeof arg === "number") {
      return this.items.find((i) => i.id === arg);
    }
    return this.items.find(arg);
  }
}
