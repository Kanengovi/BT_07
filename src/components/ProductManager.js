import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input } from 'antd';
import axios from 'axios';

export default function ProductManager({ role }) {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data));
  }, []);

  const handleEdit = (record) => {
    setEditing(record);
    form.setFieldsValue(record);
  };

  const handleSave = () => {
    const updated = form.getFieldsValue();
    setProducts(products.map(p => p.id === editing.id ? { ...p, ...updated } : p));
    setEditing(null);
  };

  const columns = [
    { title: 'Tên', dataIndex: 'title' },
    { title: 'Giá', dataIndex: 'price' },
    { title: 'Loại', dataIndex: 'category' },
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
      <Table dataSource={products} columns={columns} rowKey="id" />
      <Modal
        title="Chỉnh sửa sản phẩm"
        open={!!editing}
        onOk={handleSave}
        onCancel={() => setEditing(null)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="Tên sản phẩm">
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Giá">
            <Input type="number" />
          </Form.Item>
          <Form.Item name="category" label="Loại">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
