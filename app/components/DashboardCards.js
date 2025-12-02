// components/DashboardCards.js

"use client";
import { Card, Avatar } from "antd";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

// Komponen Card yang menggunakan shadow gradient dan tema
function StyledCard({ children, title }) {
  const { theme } = useContext(AppContext);
  
  const darkCardStyle = {
    background: '#262626', // Warna gelap card
    border: 'none',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4), 0 0 10px rgba(0, 119, 255, 0.15)', // Shadow + Blue Glow
    color: '#fff',
  };

  const darkTextStyle = {
    color: '#fff' // Warna teks untuk Header dan Body
  };

  return (
    <Card 
      title={title} 
      style={theme === 'dark' ? darkCardStyle : {}} // Mengatur background & shadow Card
      
      // FIX: Menggunakan properti 'styles' untuk menggantikan headStyle/bodyStyle deprecated
      styles={theme === 'dark' ? { 
        header: darkTextStyle, // Menggantikan headStyle
        body: darkTextStyle    // Menggantikan bodyStyle
      } : {}}
    >
      {children}
    </Card>
  );
}

export function TotalEmployeesCard({ total }) {
  return (
    <StyledCard title="Total Employees">
      <h2 style={{ color: 'inherit' }}>{total}</h2>
    </StyledCard>
  );
}

export function DepartmentsCard({ departments }) {
  return (
    <StyledCard title="Departments">
      <ul style={{ paddingLeft: 20, color: 'inherit' }}>
        {departments.map((item, index) => (
          <li key={index}>
            {typeof item === "string" ? item : item.name || item.slug || JSON.stringify(item)}
          </li>
        ))}
      </ul>
    </StyledCard>
  );
}

export function RandomEmployeeCard({ employee }) {
  if (!employee) return null;
  return (
    <StyledCard title="Employee of the Day">
      <Avatar src={employee.image} size={64} />
      <p>{employee.firstName + " " + employee.lastName}</p>
      <p>{employee.company?.name}</p>
    </StyledCard>
  );
}