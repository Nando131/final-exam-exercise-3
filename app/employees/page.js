"use client"; // karena pakai client-side filter

import { EmployeeTable } from "../components/EmployeeTable";
import { useEffect, useState } from "react";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const resUsers = await fetch("https://dummyjson.com/users");
      const dataUsers = await resUsers.json();

      const resDeps = await fetch("https://dummyjson.com/products/categories");
      const dataDeps = await resDeps.json();

      // assign random department for demo
      const usersWithDept = dataUsers.users.map((u) => ({
        ...u,
        department: dataDeps[Math.floor(Math.random() * dataDeps.length)],
      }));

      setEmployees(usersWithDept);
      setDepartments(dataDeps);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return <EmployeeTable employees={employees} departments={departments} />;
}
