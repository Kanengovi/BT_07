import React from 'react';
import { Button, Tabs } from 'antd';
import ProductManager from './ProductManager';
import UserManager from './UserManager';

export default function Dashboard({ currentUser, setCurrentUser }) {
  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Xin chào, {currentUser.username} ({currentUser.role})</h2>
      <Button onClick={handleLogout} style={{ marginBottom: 20 }}>Đăng xuất</Button>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Quản lý sản phẩm" key="1">
          <ProductManager role={currentUser.role} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Quản lý người dùng" key="2">
          <UserManager role={currentUser.role} />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
}
