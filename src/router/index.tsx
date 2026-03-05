import { createBrowserRouter, Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import { Suspense, lazy } from "react";
import MainLayout from "@/layout/MainLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
const Login = lazy(() => import("@/pages/Login"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const Students = lazy(() => import("@/pages/admin/Students"));
const ScoresEntry = lazy(() => import("@/pages/admin/ScoresEntry"));
const Courses = lazy(() => import("@/pages/admin/Courses"));
const MyScores = lazy(() => import("@/pages/student/MyScores"));
const Timetable = lazy(() => import("@/pages/student/Timetable"));
const Profile = lazy(() => import("@/pages/student/Profile"));

const routes: RouteObject[] = [
  {
    path: "/login",
    element: (
      <Suspense fallback={<div className="p-6">加载中...</div>}>
        <Login />
      </Suspense>
    ),
  },
  { index: true, element: <Navigate to="/login" replace /> },
  {
    element: <ProtectedRoute allow={["admin"]} />,
    children: [
      {
        path: "/admin",
        element: <MainLayout />,
        handle: { breadcrumb: "管理员" },
        children: [
          { index: true, element: <Navigate to="/admin/dashboard" replace /> },
          {
            path: "dashboard",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <AdminDashboard />
              </Suspense>
            ),
            handle: { breadcrumb: "仪表盘" },
          },
          {
            path: "students",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <Students />
              </Suspense>
            ),
            handle: { breadcrumb: "学生管理" },
          },
          {
            path: "scores",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <ScoresEntry />
              </Suspense>
            ),
            handle: { breadcrumb: "成绩录入" },
          },
          {
            path: "courses",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <Courses />
              </Suspense>
            ),
            handle: { breadcrumb: "课程管理" },
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute allow={["student"]} />,
    children: [
      {
        path: "/student",
        element: <MainLayout />,
        handle: { breadcrumb: "学生" },
        children: [
          { index: true, element: <Navigate to="/student/my-scores" replace /> },
          {
            path: "my-scores",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <MyScores />
              </Suspense>
            ),
            handle: { breadcrumb: "我的成绩" },
          },
          {
            path: "timetable",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <Timetable />
              </Suspense>
            ),
            handle: { breadcrumb: "课程表" },
          },
          {
            path: "profile",
            element: (
              <Suspense fallback={<div className="p-6">加载中...</div>}>
                <Profile />
              </Suspense>
            ),
            handle: { breadcrumb: "个人中心" },
          },
        ],
      },
    ],
  },
  { path: "*", element: <div className="p-6">页面不存在</div> },
];

const router = createBrowserRouter(routes);

export default router;
