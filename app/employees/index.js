import { useState, useEffect, useContext } from "react";
import { Table, Input, Select, Card, Space } from "antd";
import Link from "next/link";
import { AppContext } from "../context/AppContext";

const { Option } = Select;

export default async function EmployeesPage() {
  const { selectedDepartment } = useContext(AppContext);

  const resUsers = await fetch("https://dummyjson.com/users");
  const dataUsers = await resUsers.json();
  const resDep = await fetch("https://dummyjson.com/products/categories");
  const categories = await resDep.json();

  const employees = dataUsers.users.map((u) => ({
    ...u,
    department: categories[Math.floor(Math.random() * categories.length)],
  }));

  return <EmployeeTable employees={employees} departments={categories} selectedDepartment={selectedDepartment} />;
}

// EmployeeTable sebagai client component
"use client";
import { EmployeeTable } from "../components/EmployeeTable";
