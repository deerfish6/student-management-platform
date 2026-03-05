import { Card, Form, Input, Button, message } from "antd";
import { useData } from "../../context/DataContext";

export default function Profile() {
  const { students, setStudents } = useData();
  const me = students[0];
  const [form] = Form.useForm();
  const onSave = async () => {
    const values = await form.validateFields();
    setStudents((list) =>
      list.map((s) => (s.id === me.id ? { ...s, name: values.name, className: values.className } : s))
    );
    message.success("已保存个人信息");
  };
  return (
    <Card title="个人中心">
      <Form form={form} layout="vertical" initialValues={{ name: me.name, studentId: me.studentId, className: me.className }}>
        <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="studentId" label="学号">
          <Input disabled />
        </Form.Item>
        <Form.Item name="className" label="班级" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Button type="primary" onClick={onSave}>
          保存
        </Button>
      </Form>
    </Card>
  );
}
