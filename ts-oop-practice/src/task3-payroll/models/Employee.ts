import { Department, EmployeeType } from "./enums";
import { Entity, Payable, Printable } from "./interfaces";

interface BaseData {
  id: number;
  name: string;
  department: Department;
  email?: string;
}

export type EmployeeData =
  | (BaseData & { type: EmployeeType.FullTime; monthlySalary: number; bonus: number })
  | (BaseData & { type: EmployeeType.PartTime; hoursWorked: number; hourlyRate: number })
  | (BaseData & { type: EmployeeType.Contractor; projectFee: number });

export const formatMoney = (n: number): string =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export abstract class Employee implements Entity, Payable, Printable {
  static created = 0;
  abstract readonly type: EmployeeType;
  public email?: string;

  constructor(
    public readonly id: number,
    public name: string,
    public department: Department
  ) {
    Employee.created++;
  }

  abstract calculatePay(): number;

  get info(): string {
    return `${this.name} | ${Department[this.department]}`;
  }

  toReport(): string {
    return `${this.id} | ${this.info} | ${formatMoney(this.calculatePay())} EGP`;
  }

  static create(data: EmployeeData): Employee {
    const employee = Employee.build(data);
    employee.email = data.email;
    return employee;
  }

  private static build(data: EmployeeData): Employee {
    switch (data.type) {
      case EmployeeType.FullTime:
        return new FullTimeEmployee(data.id, data.name, data.department, data.monthlySalary, data.bonus);
      case EmployeeType.PartTime:
        return new PartTimeEmployee(data.id, data.name, data.department, data.hoursWorked, data.hourlyRate);
      case EmployeeType.Contractor:
        return new Contractor(data.id, data.name, data.department, data.projectFee);
    }
  }
}

export class FullTimeEmployee extends Employee {
  readonly type = EmployeeType.FullTime;

  constructor(
    id: number,
    name: string,
    department: Department,
    private monthlySalary: number,
    private bonus: number
  ) {
    super(id, name, department);
  }

  calculatePay(): number {
    return (this.monthlySalary + this.bonus) * 0.9;
  }
}

export class PartTimeEmployee extends Employee {
  readonly type = EmployeeType.PartTime;

  constructor(
    id: number,
    name: string,
    department: Department,
    private hoursWorked: number,
    private hourlyRate: number
  ) {
    super(id, name, department);
  }

  calculatePay(): number {
    const regular = Math.min(this.hoursWorked, 120);
    const extra = Math.max(this.hoursWorked - 120, 0);
    return regular * this.hourlyRate + extra * this.hourlyRate * 1.5;
  }
}

export class Contractor extends Employee {
  readonly type = EmployeeType.Contractor;

  constructor(id: number, name: string, department: Department, private projectFee: number) {
    super(id, name, department);
  }

  calculatePay(): number {
    return this.projectFee;
  }

  override toReport(): string {
    return `${super.toReport()} (external)`;
  }
}
