import { Button, Modal, Table, Form, Input, Space, Card, Popconfirm, message } from "antd";
import type { TableProps } from "antd";
import { useMemo, useState } from "react";
import { useData } from "../../context/DataContext";
import type { Student } from "../../mock/data";

export default function Students() {
  const { students, setStudents } = useData();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form] = Form.useForm();

  const columns: TableProps<Student>["columns"] = useMemo(
    () => [
      { title: "姓名", dataIndex: "name", key: "name" },
      { title: "学号", dataIndex: "studentId", key: "studentId" },
      { title: "班级", dataIndex: "className", key: "className" },
      {
        title: "操作",
        key: "action",
        width: 160,
        render: (_, record) => (
          <Space>
            <Button
              type="link"
              onClick={() => {
                setEditing(record);
                setOpen(true);
                form.setFieldsValue(record);
              }}
            >
              编辑
            </Button>
            <Popconfirm
              title="确认删除该学生？"
              onConfirm={() => setStudents((prev) => prev.filter((s) => s.id !== record.id))}
            >
              <Button type="link" danger>
                删除
              </Button>
            </Popconfirm>
          </Space>
        ),
      },
    ],
    [form, setStudents]
  );

  const onCreate = async () => {
    const values = await form.validateFields();
    if (editing) {
      setStudents((list) =>
        list.map((s) => (s.id === editing.id ? { ...editing, ...values } : s))
      );
      message.success("已更新学生信息");
    } else {
      const newStu: Student = {
        id: Math.max(0, ...students.map((s) => s.id)) + 1,
        name: values.name,
        studentId: values.studentId,
        className: values.className,
        scores: { math: [0], english: [0], cs: [0] },
      };
      setStudents((list) => [newStu, ...list]);
      message.success("已新增学生");
    }
    setEditing(null);
    setOpen(false);
    form.resetFields();
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="text-lg font-semibold">学生管理</div>
        <Button
          type="primary"
          onClick={() => {
            setEditing(null);
            setOpen(true);
            form.resetFields();
          }}
        >
          新增学生
        </Button>
      </div>
      <Table<Student> rowKey="id" columns={columns} dataSource={students} pagination={{ pageSize: 10 }} />
      <Modal
        title={editing ? "编辑学生" : "新增学生"}
        open={open}
        onOk={onCreate}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
        }}
        okText="确定"
        cancelText="取消"
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="studentId" label="学号" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="className" label="班级" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
