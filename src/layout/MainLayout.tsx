import { Layout, Menu, Breadcrumb, Avatar, Dropdown, Space, theme } from "antd";
import {
  DashboardOutlined,
  TeamOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Link, Outlet, useLocation, useMatches, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const { Header, Sider, Content } = Layout;

type CrumbHandle = { breadcrumb?: string };
function Crumbs() {
  const matches = useMatches();
  const items = matches
    .filter((m) => m.handle && (m.handle as CrumbHandle).breadcrumb)
    .map((m) => ({ title: (m.handle as CrumbHandle).breadcrumb as string }));
  return <Breadcrumb items={items} />;
}

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const { user, logout } = useAuth();

  const selectedKey = useMemo(() => {
    if (location.pathname.includes("/admin")) {
      if (location.pathname.includes("/dashboard")) return "admin-dashboard";
      if (location.pathname.includes("/students")) return "admin-students";
      if (location.pathname.includes("/scores")) return "admin-scores";
      if (location.pathname.includes("/courses")) return "admin-courses";
    } else if (location.pathname.includes("/student")) {
      if (location.pathname.includes("/my-scores")) return "student-my-scores";
      if (location.pathname.includes("/timetable")) return "student-timetable";
      if (location.pathname.includes("/profile")) return "student-profile";
    }
    return "";
  }, [location.pathname]);

  const adminItems = [
    { key: "admin-dashboard", icon: <DashboardOutlined />, label: <Link to="/admin/dashboard">仪表盘</Link> },
    { key: "admin-students", icon: <TeamOutlined />, label: <Link to="/admin/students">学生管理</Link> },
    { key: "admin-scores", icon: <TeamOutlined />, label: <Link to="/admin/scores">成绩录入</Link> },
    { key: "admin-courses", icon: <TeamOutlined />, label: <Link to="/admin/courses">课程管理</Link> },
  ];
  const studentItems = [
    { key: "student-my-scores", icon: <DashboardOutlined />, label: <Link to="/student/my-scores">我的成绩</Link> },
    { key: "student-timetable", icon: <TeamOutlined />, label: <Link to="/student/timetable">课程表</Link> },
    { key: "student-profile", icon: <TeamOutlined />, label: <Link to="/student/profile">个人中心</Link> },
  ];

  const userMenu = {
    items: [
      { key: "role", label: user ? `角色：${user.role === "admin" ? "管理员" : "学生"}` : "未登录" },
      { type: "divider" as const },
      { key: "logout", label: "退出登录" },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === "logout") {
        logout();
        navigate("/login", { replace: true });
      }
    },
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider collapsible collapsed={collapsed} trigger={null}>
        <div className="h-12 m-3 rounded bg-white/10 flex items-center justify-center text-white font-semibold">
          {collapsed ? "Admin" : "React Admin"}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={user?.role === "admin" ? adminItems : studentItems}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <div className="flex items-center justify-between px-4">
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="text-xl p-2"
              aria-label="toggle-sider"
            >
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </button>
            <div className="flex items-center gap-4">
              <Crumbs />
              <Dropdown menu={userMenu}>
                <Space className="cursor-pointer">
                  <Avatar size="small" icon={<UserOutlined />} />
                  <span>Admin</span>
                </Space>
              </Dropdown>
            </div>
          </div>
        </Header>
        <Content style={{ margin: "16px" }}>
          <div
            style={{
              padding: 16,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
