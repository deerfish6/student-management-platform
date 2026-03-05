import { Card, Form, Input, Button, message } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values: { username: string; password: string }) => {
    const ok = await login(values.username, values.password);
    if (!ok) {
      if (!/^[A-Za-z0-9_]{1,20}$/.test(values.username)) {
        message.error("用户名需为1-20位字母或数字");
        return;
      }
      if (!/^[A-Za-z0-9]{6,}$/.test(values.password)) {
        message.error("密码需为6位以上字母或数字");
        return;
      }
      message.error("用户名或密码错误");
      return;
    }
    if (values.username === "admin") navigate("/admin/dashboard", { replace: true });
    else navigate("/student/my-scores", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card title="学生成绩管理系统" className="w-[360px] shadow">
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="username"
            label="用户名"
            rules={[
              { required: true, message: "请输入用户名" },
              {
                pattern: /^[A-Za-z0-9_]{1,20}$/,
                message: "用户名需为1-20位字母或数字",
              },
            ]}
          >
            <Input placeholder="admin 或 student" />
          </Form.Item>
          <Form.Item
            name="password"
            label="密码"
            rules={[
              { required: true, message: "请输入密码" },
              { pattern: /^[A-Za-z0-9]{6,}$/, message: "密码需为6位以上字母或数字" },
            ]}
          >
            <Input.Password placeholder="123456" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            登录
          </Button>
        </Form>
      </Card>
    </div>
  );
}
