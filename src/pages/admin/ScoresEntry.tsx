import { Card, Form, Select, InputNumber, Button, message } from "antd";
import { useData } from "../../context/DataContext";
import { subjects, type SubjectKey } from "../../mock/data";

export default function ScoresEntry() {
  const { students, setStudents } = useData();
  const [form] = Form.useForm();

  const onSubmit = async () => {
    const values = await form.validateFields();
    const sid = values.studentId as string;
    const sub = values.subject as SubjectKey;
    const score = values.score as number;

    setStudents((list) =>
      list.map((s) =>
        s.studentId === sid ? { ...s, scores: { ...s.scores, [sub]: [...s.scores[sub], score] } } : s
      )
    );
    message.success("已录入成绩");
    form.resetFields();
  };

  return (
    <Card title="成绩录入">
      <Form layout="inline" form={form}>
        <Form.Item name="studentId" label="学生" rules={[{ required: true }]}>
          <Select
            style={{ minWidth: 220 }}
            options={students.map((s) => ({ value: s.studentId, label: `${s.name}（${s.studentId}）` }))}
          />
        </Form.Item>
        <Form.Item name="subject" label="科目" rules={[{ required: true }]}>
          <Select style={{ minWidth: 160 }} options={subjects.map((s) => ({ value: s.key, label: s.label }))} />
        </Form.Item>
        <Form.Item name="score" label="分数" rules={[{ required: true }]}>
          <InputNumber min={0} max={100} />
        </Form.Item>
        <Form.Item>
          <Button type="primary" onClick={onSubmit}>
            提交
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}
