import React, { useState } from 'react';
import { Input, Button, Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';


export const users = [
  { username: 'admin', password: 'admin1234', role: 'admin' },
  { username: 'user', password: 'user1234', role: 'user' }
];

export default function Login({ setCurrentUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      setCurrentUser(found);
      navigate('/dashboard');
    } else {
      message.error('Sai tài khoản hoặc mật khẩu');
    }
  };

  return (
    <Card title="Đăng nhập" style={{ width: 300, margin: '100px auto' }}>
      <Input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <Input.Password placeholder="Password" onChange={e => setPassword(e.target.value)} style={{ marginTop: 10 }} />
      <Button type="primary" onClick={handleLogin} style={{ marginTop: 10, width: '100%' }}>
        Đăng nhập
      </Button>
    </Card>
  );
}
