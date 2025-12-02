// app/employees/[id]/page.js

"use client"; 

import { useEffect, useState, useContext } from 'react';
import { Card, Typography, Button, Space } from 'antd';
import { AppContext } from '../../context/AppContext'; 
import { useRouter, usePathname } from 'next/navigation'; 

const { Title, Text } = Typography;

const EMPLOYEE_DATA_KEY = 'modifiedEmployeeData';

// Fungsi getEmployeeDetail tetap sama
const getEmployeeDetail = (id) => {
    if (typeof window === 'undefined' || !id) return null;

    const storedData = sessionStorage.getItem(EMPLOYEE_DATA_KEY);
    if (storedData) {
        try {
            const employees = JSON.parse(storedData);
            const foundEmployee = employees.find(e => e.id.toString() === id.toString());
            if (foundEmployee) {
                return foundEmployee;
            }
        } catch (e) {
            console.error("Error parsing stored employee data:", e);
        }
    }
    return null; 
};


export default function EmployeeDetailPage({ params }) {
    
    // Mengambil ID dari pathname untuk menghindari warning Next.js
    const pathname = usePathname(); 
    const id = pathname.split('/').pop(); 

    const { theme } = useContext(AppContext);
    const router = useRouter();
    const [employee, setEmployee] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (id) {
            const detail = getEmployeeDetail(id);
            setEmployee(detail);
            setIsLoading(false);
        }
    }, [id]); 

    const darkCardStyle = {
        background: '#262626',
        border: '1px solid #434343',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
        color: '#fff',
        marginTop: '24px',
    };

    const darkTextStyle = {
        color: '#fff'
    };

    if (isLoading) {
        return (
            <Card style={theme === 'dark' ? darkCardStyle : {}}>
                <Title level={2} style={theme === 'dark' ? darkTextStyle : {}}>Loading...</Title>
            </Card>
        );
    }

    if (!employee) {
        return (
            <Card style={theme === 'dark' ? darkCardStyle : {}}>
                <Title level={2} style={theme === 'dark' ? darkTextStyle : {}}>Karyawan tidak ditemukan.</Title>
                <Button onClick={() => router.push('/employees')} style={{ marginTop: 15 }}>
                    Kembali ke Daftar Karyawan
                </Button>
            </Card>
        );
    }
    
    const fullName = `${employee.firstName} ${employee.lastName}`;
    const companyName = employee.company?.name || 'N/A';
    const departmentName = employee.department?.name || 'N/A';

    // Mendapatkan URL Avatar (diasumsikan propertinya bernama 'image')
    const avatarUrl = employee.image;


    return (
        <Card 
            title={<Title level={3} style={theme === 'dark' ? darkTextStyle : {}}>{fullName}</Title>}
            style={theme === 'dark' ? darkCardStyle : {}}
            styles={theme === 'dark' ? { header: darkTextStyle } : {}}
        >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                
                {/* --- PERUBAHAN UTAMA DI SINI: MENAMPILKAN AVATAR --- */}
                <div style={{ 
                    width: 100, 
                    height: 100, 
                    borderRadius: '50%', // Membuatnya bulat
                    marginBottom: 15, 
                    overflow: 'hidden', // Memastikan gambar pas di dalam lingkaran
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    background: theme === 'dark' ? '#333' : '#eee',
                    border: '3px solid #1890ff' // Border agar terlihat lebih baik
                }}>
                    {avatarUrl ? (
                        // Jika ada URL gambar, tampilkan gambar
                        <img 
                            src={avatarUrl} 
                            alt={`${fullName} Avatar`} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    ) : (
                        // Jika tidak ada URL gambar, tampilkan placeholder
                        <Text style={{ color: theme === 'dark' ? '#aaa' : '#888' }}>Avatar</Text>
                    )}
                </div>
                {/* ---------------------------------------------------- */}
                
                <Text style={theme === 'dark' ? darkTextStyle : {}}>
                    Email: <span style={{ fontWeight: 'bold' }}>{employee.email || 'N/A'}</span>
                </Text>
                
                <Text style={theme === 'dark' ? darkTextStyle : {}}>
                    Phone: <span style={{ fontWeight: 'bold' }}>{employee.phone || 'N/A'}</span>
                </Text>
                
                <Text style={theme === 'dark' ? darkTextStyle : {}}>
                    Age: <span style={{ fontWeight: 'bold' }}>{employee.age || 'N/A'}</span>
                </Text>
                
                <Text style={theme === 'dark' ? darkTextStyle : {}}>
                    Company: <span style={{ fontWeight: 'bold' }}>{companyName}</span>
                </Text>

                <Text style={theme === 'dark' ? darkTextStyle : {}}>
                    Department: <span style={{ fontWeight: 'bold' }}>{departmentName}</span>
                </Text>
                
                <Space style={{ marginTop: 20 }}>
                    <Button onClick={() => router.push('/employees')}>
                        Back
                    </Button>
                </Space>
            </div>
        </Card>
    );
}