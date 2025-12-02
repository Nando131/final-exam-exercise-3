"use client";
import { Modal, Form, Input, Select, Button } from "antd";
const { Option } = Select;

export default function EmployeeForm({ visible, onCancel, onSubmit, employee, departments }) {
  const [form] = Form.useForm();

  const handleOk = () => {
    form.validateFields().then(values => onSubmit(values));
  };

  return (
    <Modal title="Edit Employee" open={visible} onCancel={onCancel} onOk={handleOk}>
      <Form form={form} initialValues={employee} layout="vertical">
        <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>
        <Form.Item name="department" label="Department" rules={[{ required: true }]}>
          <Select>
            {departments.map((d) => <Option key={d} value={d}>{d}</Option>)}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
}
