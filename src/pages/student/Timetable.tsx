import { Card, Table } from "antd";

const data = [
  { key: "Mon", day: "周一", periods: ["数学", "英语", "计算机", "体育", "自习"] },
  { key: "Tue", day: "周二", periods: ["英语", "计算机", "数学", "政治", "自习"] },
  { key: "Wed", day: "周三", periods: ["计算机", "数学", "英语", "历史", "自习"] },
  { key: "Thu", day: "周四", periods: ["数学", "物理", "英语", "计算机", "自习"] },
  { key: "Fri", day: "周五", periods: ["计算机", "数学", "英语", "班会", "自习"] },
];

export default function Timetable() {
  return (
    <Card title="本周课程表">
      <Table
        rowKey="key"
        pagination={false}
        dataSource={data}
        columns={[
          { title: "星期", dataIndex: "day", width: 100 },
          ...Array.from({ length: 5 }).map((_, i) => ({
            title: `第${i + 1}节`,
            render: (_: unknown, row: (typeof data)[number]) => row.periods[i],
            key: `p${i}`,
          })),
        ]}
      />
    </Card>
  );
}
