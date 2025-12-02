import { TotalEmployeesCard, DepartmentsCard, RandomEmployeeCard } from "../components/DashboardCards";
import RandomEmployeeClient from "../components/RandomEmployeeClient";

// Server Component: SSR + SSG
export default async function DashboardPage() {
  const resUsers = await fetch("https://dummyjson.com/users");
  const dataUsers = await resUsers.json();
  const totalEmployees = dataUsers.total;

  const resDep = await fetch("https://dummyjson.com/products/categories");
  const departments = await resDep.json();

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <TotalEmployeesCard total={totalEmployees} />
      <DepartmentsCard departments={departments} />
      <RandomEmployeeClient />
    </div>
  );
}
