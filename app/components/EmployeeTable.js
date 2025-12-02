// components/EmployeeTable.js

"use client";
import { useState, useEffect, useContext, useMemo } from "react"; 
import { Table, Input, Select, Card, Space, Popconfirm, message, Button, Modal, Form } from "antd"; 
import Link from "next/link";
import { AppContext } from "../context/AppContext";
import { TrashFolder } from "./TrashFolder"; 

const { Option } = Select;

// KUNCI UNTUK SESSION STORAGE
const EMPLOYEE_DATA_KEY = 'modifiedEmployeeData';

// FUNGSI HELPER UNTUK MENGAMBIL DATA AWAL (MEMBACA DARI SESSION STORAGE)
const getInitialEmployeeData = (initialEmployees) => {
    if (typeof window !== 'undefined') {
        const storedData = sessionStorage.getItem(EMPLOYEE_DATA_KEY);
        if (storedData) {
            try {
                return JSON.parse(storedData);
            } catch (e) {
                console.error("Error parsing stored employee data:", e);
                sessionStorage.removeItem(EMPLOYEE_DATA_KEY);
            }
        }
    }
    // Jika tidak ada data tersimpan, gunakan data awal dari prop
    return initialEmployees;
};


export function EmployeeTable({ employees, departments, selectedDepartment }) {
  const { theme } = useContext(AppContext);
  
  // PERUBAHAN 1: Inisialisasi state dari Session Storage
  const [employeeData, setEmployeeData] = useState(getInitialEmployeeData(employees)); 
  
  const [filteredEmployees, setFilteredEmployees] = useState(employeeData);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState(selectedDepartment || "");
  const [softDeletedIds, setSoftDeletedIds] = useState(new Set()); 

  // State untuk Modal Edit (tetap sama)
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [form] = Form.useForm(); 

  // PERUBAHAN 2: useEffect untuk menyimpan data ke Session Storage setiap kali data berubah
  useEffect(() => {
    if (typeof window !== 'undefined') {
        sessionStorage.setItem(EMPLOYEE_DATA_KEY, JSON.stringify(employeeData));
    }
  }, [employeeData]);

  // PERUBAHAN 3: useEffect untuk menyimpan data awal jika Session Storage kosong saat pertama kali load
  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem(EMPLOYEE_DATA_KEY)) {
        sessionStorage.setItem(EMPLOYEE_DATA_KEY, JSON.stringify(employees));
    }
  }, [employees]);


  // Style Card untuk Dark Theme (tetap sama)
  const darkCardStyle = {
    background: '#262626',
    border: 'none',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4), 0 0 10px rgba(0, 119, 255, 0.15)',
    color: '#fff',
  };
  
  const darkTextStyle = {
      color: '#fff'
  };
  
  // --- FUNGSI EDIT MODAL ---
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setIsModalVisible(true);
    form.setFieldsValue(employee);
  };

  const handleSave = (values) => {
    setEmployeeData(prevData => 
      prevData.map(e => 
        e.id === editingEmployee.id ? { ...e, ...values } : e
      )
    );
    message.success(`Data karyawan ${values.firstName} berhasil diperbarui.`);
    setIsModalVisible(false);
    setEditingEmployee(null);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingEmployee(null);
    form.resetFields();
  };
  
  // --- FUNGSI TRASH/RESTORE/DELETE/RESET ---

  const handleRestore = (id) => {
      setSoftDeletedIds(prevIds => {
          const newIds = new Set(prevIds);
          newIds.delete(id);
          return newIds;
      });
      message.success(`Karyawan ID ${id} berhasil dikembalikan ke tabel utama.`);
  };
  
  const handleRestoreAll = () => {
      if (softDeletedIds.size === 0) return;

      const count = softDeletedIds.size;
      setSoftDeletedIds(new Set()); 
      message.success(`${count} karyawan berhasil dikembalikan.`);
  };

  const handleDeletePermanent = (id) => {
      setSoftDeletedIds(prevIds => {
          const newIds = new Set(prevIds);
          newIds.delete(id); 
          return newIds;
      });
      setEmployeeData(prevData => prevData.filter(e => e.id !== id));
      message.error(`Karyawan ID ${id} telah dihapus permanen (simulasi).`);
  };

  const handleDeleteAll = () => {
      if (softDeletedIds.size === 0) return;
      
      const idsToDelete = Array.from(softDeletedIds);

      setEmployeeData(prevData => prevData.filter(e => !idsToDelete.includes(e.id)));
      
      setSoftDeletedIds(new Set()); 
      message.error(`${idsToDelete.length} karyawan telah dihapus permanen dari Folder Delete.`);
  };

  const handleResetAll = () => {
      setSoftDeletedIds(new Set()); 
      setSearch("");
      setDepartmentFilter("");
      
      // Menggunakan data Awal dari prop, bukan dari state
      if (typeof window !== 'undefined') {
          sessionStorage.removeItem(EMPLOYEE_DATA_KEY); // Hapus semua modifikasi
      }
      setEmployeeData(employees); // Reset data ke data prop awal
      message.info(`Semua filter dan status penghapusan telah di-reset ke tampilan awal.`);
  };


  const handleSoftDelete = (id) => {
    setSoftDeletedIds(prevIds => {
        const newIds = new Set(prevIds);
        newIds.add(id);
        return newIds;
    });
    message.info(`Karyawan dipindahkan ke Folder Delete.`);
  };


  // Memfilter karyawan yang BELUM terhapus (untuk main table)
  const nonDeletedEmployees = useMemo(() => {
    return employeeData.filter(e => !softDeletedIds.has(e.id));
  }, [employeeData, softDeletedIds]);
  
  // Memfilter karyawan yang SUDAH terhapus (untuk Trash Folder)
  const deletedEmployeesList = useMemo(() => {
    return employeeData.filter(e => softDeletedIds.has(e.id));
  }, [employeeData, softDeletedIds]);


  // normalize department names (tetap sama)
  const departmentNames = departments.map((d) =>
    typeof d === "string" ? d : d.name
  );

  // Logika Filter untuk Main Table (tetap sama)
  useEffect(() => {
    let filtered = nonDeletedEmployees; 

    if (search) {
      filtered = filtered.filter((e) =>
        (e.firstName + " " + e.lastName)
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (departmentFilter) {
      filtered = filtered.filter(
        (e) => e.department?.name === departmentFilter
      );
    }

    setFilteredEmployees(filtered);
    
  }, [search, departmentFilter, nonDeletedEmployees]); 

  const columns = [
    {
      title: "Name",
      render: (_, r) => r.firstName + " " + r.lastName,
    },
    { title: "Email", dataIndex: "email" },
    { title: "Company", dataIndex: ["company", "name"] },
    { title: "Department", render: (_, r) => r.department?.name },
    {
      title: "Action",
      render: (_, r) => (
        <Space size="middle">
            {/* LINK VIEW DETAILS HARUS MENGGUNAKAN DATA DARI SESSION STORAGE */}
            <Link 
                href={`/employees/${r.id}`} 
                style={theme === 'dark' ? { color: '#90CAF9' } : {}}
            >
                View Details
            </Link>
            
            {/* Tombol Edit (tetap sama) */}
            <Button 
                type="link" 
                onClick={() => handleEdit(r)} 
                style={{ padding: 0 }}
            >
                Edit
            </Button>

            <Popconfirm
                title="Pindahkan ke Folder Delete" 
                description={`Anda ingin memasukkan ${r.firstName} ke Folder Delete?`}
                onConfirm={() => handleSoftDelete(r.id)}
                okText="Ya, Pindahkan"
                cancelText="Batal"
                placement="topRight" 
            >
                <Button danger type="link" style={{ padding: 0 }}>
                    Delete
                </Button>
            </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Card 
        title="Employees" 
        style={theme === 'dark' ? darkCardStyle : {}}
        styles={theme === 'dark' ? { header: darkTextStyle } : {}}
      >
        <Space style={{ marginBottom: 16 }} wrap>
          <Input
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Select
            placeholder="Filter by department"
            value={departmentFilter}
            onChange={setDepartmentFilter}
            allowClear
            style={{ width: 200 }}
          >
            {departmentNames.map((name, i) => (
              <Option key={i} value={name}>
                {name}
              </Option>
            ))}
          </Select>
        </Space>

        <Table
          columns={columns}
          dataSource={filteredEmployees}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </Card>
      
      {/* RENDER TRASH FOLDER (tetap sama) */}
      <TrashFolder
        employees={deletedEmployeesList} 
        onRestore={handleRestore}
        onDeletePermanent={handleDeletePermanent}
        onRestoreAll={handleRestoreAll} 
        onDeleteAll={handleDeleteAll}
        onResetAll={handleResetAll} 
        deletedCount={deletedEmployeesList.length}
      />

      {/* MODAL UNTUK EDIT KARYAWAN (tetap sama) */}
      <Modal
        title={`Edit Karyawan: ${editingEmployee?.firstName || ''}`}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null} 
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          initialValues={editingEmployee || {}}
          style={{ paddingTop: 20 }}
        >
          <Form.Item
            name="firstName"
            label="Nama Depan"
            rules={[{ required: true, message: 'Harap masukkan nama depan!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="Nama Belakang"
            rules={[{ required: true, message: 'Harap masukkan nama belakang!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Harap masukkan email yang valid!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item>
            <Space style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button onClick={handleCancel}>Batal</Button>
                <Button type="primary" htmlType="submit">
                    Simpan Perubahan
                </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}