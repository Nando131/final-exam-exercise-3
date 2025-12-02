"use client";
import "./globals.css";
import { AppProvider, AppContext } from "./context/AppContext";
import { Layout, Menu, Switch, Typography } from "antd";
import { useContext, useEffect, useState } from "react"; // <-- Import useState
import Link from "next/link";
import { usePathname } from 'next/navigation';
// Import Icon biar cantik
import { DashboardOutlined, UserOutlined } from "@ant-design/icons";

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <MainLayout>{children}</MainLayout>
        </AppProvider>
      </body>
    </html>
  );
}

function MainLayout({ children }) {
  const { theme, setTheme } = useContext(AppContext);
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false); // <-- DITAMBAHKAN: State untuk Hydration Fix

  // Apply body class for dark/light & set isClient true
  useEffect(() => {
    document.body.className = theme;
    setIsClient(true); // Komponen sudah di-mount di sisi klien
  }, [theme]);
  
  // Fungsi untuk menentukan key mana yang terpilih berdasarkan URL
  const getSelectedKey = (path) => {
    if (path.startsWith('/employees')) return ['2'];
    if (path.startsWith('/dashboard')) return ['1'];
    return ['1']; // Default
  };

  const items = [
    { 
      key: "1", 
      icon: <DashboardOutlined />, 
      label: <Link href="/dashboard">Dashboard</Link> 
    },
    { 
      key: "2", 
      icon: <UserOutlined />, 
      label: <Link href="/employees">Employees</Link> 
    },
  ];

  // --- VARIABEL TEMA FINAL ---
  const mainLayoutBg = theme === "dark" ? "#1f1f1f" : "#f0f2f5";
  const headerBg = theme === "dark" ? "#1f1f1f" : "#1890ff";
  const contentCardBg = theme === "dark" ? "#262626" : "#fff";
  const contentCardColor = theme === "dark" ? "#fff" : "#000";

  return (
    <Layout style={{ minHeight: "100vh", background: mainLayoutBg }}>
      <Sider 
        theme={theme} 
        key={theme} 
        width={250} 
        style={{
          boxShadow: "2px 0 6px rgba(0,21,41,0.08)"
        }}
      >
        {/* LOGO */}
        <div 
          style={{
            margin: "16px",
            height: "50px",
            background: "linear-gradient(135deg, #1890ff 0%, #0050b3 100%)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1.1rem",
            boxShadow: "0 4px 10px rgba(24, 144, 255, 0.3)"
          }}
        >
          My Company
        </div>

        {/* MENU DENGAN FIX HYDRATION ERROR (Conditional Rendering) */}
        {isClient ? (
          <Menu
            theme={theme}
            mode="inline"
            selectedKeys={getSelectedKey(pathname)} 
            items={items}
            style={{ 
              background: theme === "dark" ? "#001529" : "#fff",
              borderRight: 0 
            }}
          />
        ) : (
          <div style={{ padding: 16 }}></div>
        )}

        {/* Switch Theme di Bawah */}
        <div 
          style={{ 
            position: "absolute", 
            bottom: 20, 
            left: 0, 
            width: "100%", 
            padding: "0 24px",
            color: contentCardColor 
          }}
        >
          <div style={{ borderTop: "1px solid rgba(128,128,128,0.2)", paddingTop: "15px", display: "flex", gap: "10px", alignItems: "center" }}>
            <span>Theme:</span>
            <Switch
              checked={theme === "dark"}
              onChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
        </div>
      </Sider>

      {/* Konten Utama */}
      <Layout style={{ background: mainLayoutBg }}>
        {/* HEADER TENGAH */}
        <Header 
          style={{ 
            padding: "0 16px",
            background: headerBg,
            display: "flex",       
            alignItems: "center",  
            justifyContent: "center"
          }}
        >
          <h2 style={{ color: "#fff", margin: 0, fontWeight: 600 }}>
            My Company App
          </h2>
        </Header>

        <Content style={{ margin: "24px 16px" }}>
          {/* DIV KONTEN UTAMA */}
          <div style={{
             padding: 24,
             minHeight: 360,
             background: contentCardBg,
             borderRadius: "8px",
             color: contentCardColor
          }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}