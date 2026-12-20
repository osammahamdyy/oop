import { Department } from "./enums";
import { Employee } from "./Employee";
import { Repository } from "./Repository";

export class Payroll {
  constructor(private repo: Repository<Employee>) {}

  totalPayroll(): number {
    return this.repo.getAll().reduce((sum, e) => sum + e.calculatePay(), 0);
  }

  payrollByDepartment(): Map<Department, number> {
    const result = new Map<Department, number>();
    for (const e of this.repo.getAll()) {
      result.set(e.department, (result.get(e.department) ?? 0) + e.calculatePay());
    }
    return result;
  }

  highestPaid(): Employee {
    const all = this.repo.getAll();
    const first = all[0];
    if (!first) throw new Error("No employees");
    return all.reduce((best, e) => (e.calculatePay() > best.calculatePay() ? e : best), first);
  }
}
