import { Button, Modal, Table, Form, Input, Select, Avatar, Tag, Space, Card, Popconfirm } from "antd";
import type { TableProps } from "antd";
import { useMemo, useState } from "react";

type User = {
  id: number;
  username: string;
  avatar: string;
  email: string;
  role: "管理员" | "普通用户";
  status: "在线" | "离线";
  createdAt: string;
};

const initData: User[] = [
  { id: 1, username: "张三", avatar: "https://i.pravatar.cc/40?img=1", email: "zhangsan@example.com", role: "管理员", status: "在线", createdAt: "2026-01-05" },
  { id: 2, username: "李四", avatar: "https://i.pravatar.cc/40?img=2", email: "lisi@example.com", role: "普通用户", status: "离线", createdAt: "2026-01-12" },
  { id: 3, username: "王五", avatar: "https://i.pravatar.cc/40?img=3", email: "wangwu@example.com", role: "普通用户", status: "在线", createdAt: "2026-02-01" },
  { id: 4, username: "赵六", avatar: "https://i.pravatar.cc/40?img=4", email: "zhaoliu@example.com", role: "管理员", status: "在线", createdAt: "2026-02-14" },
  { id: 5, username: "钱七", avatar: "https://i.pravatar.cc/40?img=5", email: "qianqi@example.com", role: "普通用户", status: "离线", createdAt: "2026-02-18" },
  { id: 6, username: "孙八", avatar: "https://i.pravatar.cc/40?img=6", email: "sunba@example.com", role: "普通用户", status: "在线", createdAt: "2026-02-21" },
  { id: 7, username: "周九", avatar: "https://i.pravatar.cc/40?img=7", email: "zhoujiu@example.com", role: "管理员", status: "离线", createdAt: "2026-02-25" },
  { id: 8, username: "吴十", avatar: "https://i.pravatar.cc/40?img=8", email: "wushi@example.com", role: "普通用户", status: "在线", createdAt: "2026-03-01" },
  { id: 9, username: "郑一", avatar: "https://i.pravatar.cc/40?img=9", email: "zhengyi@example.com", role: "普通用户", status: "在线", createdAt: "2026-03-03" },
  { id: 10, username: "王二", avatar: "https://i.pravatar.cc/40?img=10", email: "wanger@example.com", role: "管理员", status: "离线", createdAt: "2026-03-04" },
];

export default function Users() {
  const [data, setData] = useState<User[]>(initData);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [query, setQuery] = useState("");

  const columns: TableProps<User>["columns"] = useMemo(
    () => [
      { title: "用户名", dataIndex: "username", key: "username", sorter: (a, b) => a.username.localeCompare(b.username) },
      {
        title: "头像",
        dataIndex: "avatar",
        key: "avatar",
        render: (v) => <Avatar src={v} alt="avatar" />,
        width: 80,
      },
      { title: "邮箱", dataIndex: "email", key: "email" },
      {
        title: "角色",
        dataIndex: "role",
        key: "role",
        filters: [
          { text: "管理员", value: "管理员" },
          { text: "普通用户", value: "普通用户" },
        ],
        onFilter: (value, record) => record.role === value,
        render: (role) => <Tag color={role === "管理员" ? "geekblue" : "green"}>{role}</Tag>,
      },
      {
        title: "状态",
        dataIndex: "status",
        key: "status",
        filters: [
          { text: "在线", value: "在线" },
          { text: "离线", value: "离线" },
        ],
        onFilter: (value, record) => record.status === value,
        render: (status) => <Tag color={status === "在线" ? "success" : "default"}>{status}</Tag>,
      },
      {
        title: "创建时间",
        dataIndex: "createdAt",
        key: "createdAt",
        sorter: (a, b) => a.createdAt.localeCompare(b.createdAt),
      },
      {
        title: "操作",
        key: "action",
        width: 120,
        render: (_: unknown, record) => (
          <Popconfirm
            title="确认删除该用户？"
            okText="删除"
            cancelText="取消"
            onConfirm={() => {
              setData((prev) => prev.filter((u) => u.id !== record.id));
            }}
          >
            <Button type="link" danger>
              删除
            </Button>
          </Popconfirm>
        ),
      },
    ],
    []
  );

  const onCreate = async () => {
    const values = await form.validateFields();
    const newUser: User = {
      id: data.length ? Math.max(...data.map((u) => u.id)) + 1 : 1,
      username: values.username,
      avatar:
        values.avatar ||
        `https://i.pravatar.cc/40?u=${encodeURIComponent(values.email || values.username)}`,
      email: values.email,
      role: values.role,
      status: values.status,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setData((d) => [newUser, ...d]);
    setOpen(false);
    form.resetFields();
  };

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((u) => u.username.toLowerCase().includes(q));
  }, [data, query]);

  return (
    <Card>
      <div className="flex items-center justify-between mb-4 gap-3">
        <div className="text-lg font-semibold">用户管理</div>
        <Space>
          <Input.Search
            allowClear
            placeholder="搜索用户名"
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: 260 }}
          />
          <Button type="primary" onClick={() => setOpen(true)}>
            新增用户
          </Button>
        </Space>
      </div>
      <Table<User> rowKey="id" columns={columns} dataSource={filteredData} pagination={{ pageSize: 10 }} />
      <Modal
        title="新增用户"
        open={open}
        onOk={onCreate}
        onCancel={() => setOpen(false)}
        okText="创建"
        cancelText="取消"
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
            <Input placeholder="输入用户名" />
          </Form.Item>
          <Form.Item name="avatar" label="头像地址">
            <Input placeholder="可选，留空将自动生成" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[{ required: true }, { type: "email" as const }]}
          >
            <Input placeholder="name@example.com" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true }]}>
            <Select
              options={[
                { value: "管理员", label: "管理员" },
                { value: "普通用户", label: "普通用户" },
              ]}
            />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true }]}>
            <Select
              options={[
                { value: "在线", label: "在线" },
                { value: "离线", label: "离线" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
