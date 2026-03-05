import { Card, Table, Tag, Select } from "antd";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { subjects, type SubjectKey } from "../../mock/data";
import SimpleLineChart from "../../components/charts/SimpleLineChart";
import { useMemo, useState } from "react";

export default function MyScores() {
  const { user } = useAuth();
  const { students } = useData();
  const me = useMemo(() => {
    if (user?.role === "student") {
      // 简单映射：student -> 学号 2026001（可按需调整）
      return students.find((s) => s.studentId === "2026001") ?? students[0];
    }
    return students[0];
  }, [students, user]);

  const [sub, setSub] = useState<SubjectKey>("math");
  const data = useMemo(
    () =>
      subjects.map((s) => ({
        key: s.key,
        subject: s.label,
        latest: me?.scores[s.key]?.at(-1) ?? 0,
        avg:
          me && me.scores[s.key].length
            ? Math.round((me.scores[s.key].reduce((a, b) => a + b, 0) / me.scores[s.key].length) * 10) / 10
            : 0,
        history: me?.scores[s.key] ?? [],
      })),
    [me]
  );

  return (
    <div className="space-y-4">
      <Card title="我的成绩">
        <Table
          rowKey="key"
          dataSource={data}
          pagination={false}
          columns={[
            { title: "科目", dataIndex: "subject" },
            {
              title: "最新分数",
              dataIndex: "latest",
              render: (v: number) => <Tag color={v >= 60 ? "success" : "error"}>{v}</Tag>,
            },
            { title: "平均分", dataIndex: "avg" },
          ]}
        />
      </Card>
      <Card
        title={
          <div className="flex items-center gap-3">
            <span>成长曲线</span>
            <Select
              value={sub}
              options={subjects.map((s) => ({ value: s.key, label: s.label }))}
              onChange={(v) => setSub(v)}
              style={{ width: 120 }}
            />
          </div>
        }
      >
        <SimpleLineChart series={[{ name: "分数", points: me?.scores[sub] ?? [] }]} />
      </Card>
    </div>
  );
}
