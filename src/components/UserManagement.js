import React, { useEffect, useState } from 'react';
import { Table, Button, Drawer, Form, Input } from 'antd';
import axios from 'axios';

export default function UserManager({ role }) {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data));
  }, []);

  const handleEdit = (record) => {
    setEditing(record);
    form.setFieldsValue(record);
  };

  const handleSave = () => {
    const updated = form.getFieldsValue();
    setUsers(users.map(u => u.id === editing.id ? { ...u, ...updated } : u));
    setEditing(null);
  };

  const columns = [
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Phone', dataIndex: 'phone' },
    { title: 'Website', dataIndex: 'website' },
    {
      title: 'Hành động',
      render: (_, record) =>
        role === 'admin' && (
          <Button onClick={() => handleEdit(record)}>Sửa</Button>
        )
    }
  ];

  return (
    <>
      <Table dataSource={users} columns={columns} rowKey="id" />
      <Drawer
        title="Chỉnh sửa người dùng"
        placement="right"
        open={!!editing}
        onClose={() => setEditing(null)}
        width={300}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên">
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email">
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>
          <Button type="primary" onClick={handleSave} style={{ marginTop: 10 }}>
            Lưu
          </Button>
        </Form>
      </Drawer>
    </>
  );
}
