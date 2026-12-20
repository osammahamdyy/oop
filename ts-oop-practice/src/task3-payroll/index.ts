import { Department, EmployeeType } from "./models/enums";
import { Employee, EmployeeData, formatMoney } from "./models/Employee";
import { Repository } from "./models/Repository";
import { Payroll } from "./models/Payroll";

const data: EmployeeData[] = [
  { id: 1, name: "Mona", department: Department.Engineering, type: EmployeeType.FullTime, monthlySalary: 28000, bonus: 2000 },
  { id: 2, name: "Karim", department: Department.Sales, type: EmployeeType.FullTime, monthlySalary: 9000, bonus: 1333.33 },
  { id: 3, name: "Youssef", department: Department.Engineering, type: EmployeeType.Contractor, projectFee: 40000 },
  { id: 4, name: "Nour", department: Department.HR, type: EmployeeType.PartTime, hoursWorked: 120, hourlyRate: 150 },
  { id: 5, name: "Hana", department: Department.Operations, type: EmployeeType.PartTime, hoursWorked: 100, hourlyRate: 143.5 },
  { id: 6, name: "Omar", department: Department.Sales, type: EmployeeType.Contractor, projectFee: 12000 },
  { id: 7, name: "Ali", department: Department.Engineering, type: EmployeeType.PartTime, hoursWorked: 100, hourlyRate: 220 },
];

const repo = new Repository<Employee>();
data.forEach((d) => repo.add(Employee.create(d)));

repo.getAll().forEach((e) => console.log(e.toReport()));

const payroll = new Payroll(repo);
console.log(`Total payroll: ${formatMoney(payroll.totalPayroll())} EGP`);

const byDepartment = [...payroll.payrollByDepartment()]
  .map(([dept, total]) => `${Department[dept]}: ${Math.round(total).toLocaleString("en-US")}`)
  .join(" · ");
console.log(byDepartment);

const top = payroll.highestPaid();
console.log(`Highest paid: ${top.name} (${formatMoney(top.calculatePay())} EGP)`);

console.log(`find(3): ${repo.find(3)?.name}`);
console.log(`find(name === "Mona"): ${repo.find((e) => e.name === "Mona")?.id}`);
console.log(`Employees created: ${Employee.created}`);
