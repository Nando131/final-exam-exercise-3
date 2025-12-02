"use client";
import { useEffect, useState } from "react";
import { RandomEmployeeCard } from "./DashboardCards";

export default function RandomEmployeeClient() {
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchRandom = async () => {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();
      const random = data.users[Math.floor(Math.random() * data.users.length)];
      setEmployee(random);
    };
    fetchRandom();
  }, []);

  return <RandomEmployeeCard employee={employee} />;
}
