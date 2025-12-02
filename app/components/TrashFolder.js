// app/components/TrashFolder.js

"use client";
import { Card, Button, Popconfirm, Typography, Space } from "antd"; 
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const { Title, Text } = Typography;

// Menerima onDeleteAll dan onResetAll sebagai props
export function TrashFolder({ employees, onRestore, onDeletePermanent, onRestoreAll, onDeleteAll, onResetAll, deletedCount }) {
  const { theme } = useContext(AppContext);

  // Style Card untuk Dark Theme (tetap sama)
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

  const itemStyle = theme === 'dark' ? { 
      padding: '12px 0', 
      borderBottom: '1px solid #434343', 
      color: '#fff',
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center'
    } : {
      padding: '12px 0', 
      borderBottom: '1px solid #f0f0f0', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center'
  };

  if (employees.length === 0) {
    // Kita tetap tampilkan tombol Reset walau folder sampah kosong,
    // karena Reset juga membersihkan filter di tabel utama.
    // Namun, untuk kesederhanaan, kita hanya tampilkan tombol reset jika ada item.
    // Jika Anda ingin tombol reset selalu ada, hapus kondisi if ini.
    // Untuk saat ini, kita biarkan saja itemnya tidak muncul
    // dan tambahkan tombol Reset di Card extra.
  }

  // Komponen tombol Restore All dengan Popconfirm
  const RestoreAllButton = (
      <Popconfirm
        title="Restore Semua Karyawan"
        description={`Anda yakin ingin mengembalikan semua (${deletedCount}) karyawan dari Folder Delete?`}
        onConfirm={onRestoreAll}
        okText="Ya, Restore Semua"
        cancelText="Batal"
      >
        <Button type="primary" disabled={deletedCount === 0}>
            Restore All ({deletedCount})
        </Button>
      </Popconfirm>
  );

  // Komponen tombol Delete All dengan Popconfirm
  const DeleteAllButton = (
      <Popconfirm
        title="Hapus Permanen Semua"
        description={`Menghapus semua (${deletedCount}) item dari Folder Delete secara permanen. Anda yakin?`}
        onConfirm={onDeleteAll}
        okText="Ya, Hapus Permanen"
        cancelText="Batal"
      >
        <Button danger disabled={deletedCount === 0}>
            Delete All
        </Button>
      </Popconfirm>
  );
  
  // DITAMBAHKAN: Komponen tombol Reset Karyawan
  const ResetAllButton = (
      <Popconfirm
        title="Reset Aplikasi Karyawan"
        description="Ini akan mengembalikan SEMUA karyawan dan menghapus semua filter. Lanjutkan?"
        onConfirm={onResetAll}
        okText="Ya, Reset"
        cancelText="Batal"
      >
        <Button style={{marginLeft: 8}}>
            Reset Karyawan
        </Button>
      </Popconfirm>
  );
  
  if (employees.length === 0) {
    // Jika tidak ada karyawan di Trash, hanya tampilkan tombol Reset Karyawan
    return (
        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
            {ResetAllButton}
        </div>
    )
  }

  return (
    <Card 
      title={<Title level={4} style={theme === 'dark' ? darkTextStyle : {}}>Folder Delete (Trash)</Title>}
      // DIUBAH: Menggunakan Space untuk menampung ketiga tombol di extra
      extra={
        <Space>
          {RestoreAllButton}
          {DeleteAllButton} 
          {ResetAllButton} {/* Tambahkan tombol Reset di sini juga */}
        </Space>
      } 
      style={theme === 'dark' ? darkCardStyle : {}}
      styles={theme === 'dark' ? { header: darkTextStyle } : {}}
    >
      
      <Space orientation="vertical" style={{ width: '100%' }} size={0}> 
        {employees.map((item, index) => (
          <div key={item.id} style={{ ...itemStyle, borderBottom: index === employees.length - 1 ? 'none' : itemStyle.borderBottom }}>
            
            {/* KONTEN (Nama dan Email) */}
            <div>
              <Text strong style={theme === 'dark' ? darkTextStyle : { display: 'block' }}>
                {item.firstName} {item.lastName}
              </Text>
              <Text style={theme === 'dark' ? { color: '#aaa' } : {}}>
                {item.email} | ID: {item.id}
              </Text>
            </div>

            {/* ACTIONS */}
            <Space size="small">
                {/* Action 1: Restore */}
                <Popconfirm
                    title="Konfirmasi Restore"
                    description={`Yakin ingin mengembalikan ${item.firstName}?`}
                    onConfirm={() => onRestore(item.id)}
                    okText="Ya, Restore"
                    cancelText="Batal"
                >
                    <Button type="primary" size="small">Restore</Button>
                </Popconfirm>

                {/* Action 2: Delete Permanent */}
                <Popconfirm
                    title="Hapus Permanen"
                    description={`Menghapus ${item.firstName} akan menghapusnya selamanya. Anda yakin?`}
                    onConfirm={() => onDeletePermanent(item.id)}
                    okText="Ya, Hapus"
                    cancelText="Batal"
                >
                    <Button danger size="small">Delete Permanent</Button>
                </Popconfirm>
            </Space>
          </div>
        ))}
      </Space>
    </Card>
  );
}