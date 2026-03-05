import { Card, Input, Button, Table, Popconfirm } from "antd";
import { useData } from "../../context/DataContext";
import { useState } from "react";

export default function Courses() {
  const { courses, addCourse, removeCourse } = useData();
  const [inputVal, setInputVal] = useState("");
  return (
    <Card title="课程管理">
      <div className="flex items-center gap-2 mb-4">
        <Input placeholder="课程名称" value={inputVal} onChange={(e) => setInputVal(e.target.value)} style={{ width: 240 }} />
        <Button type="primary" onClick={() => addCourse(inputVal)}>
          新增课程
        </Button>
      </div>
      <Table
        rowKey="name"
        dataSource={courses}
        columns={[
          { title: "课程名称", dataIndex: "name" },
          {
            title: "操作",
            render: (_, record) => (
              <Popconfirm title="确认删除该课程？" onConfirm={() => removeCourse(record.name)}>
                <Button type="link" danger>
                  删除
                </Button>
              </Popconfirm>
            ),
          },
        ]}
        pagination={false}
      />
    </Card>
  );
}
