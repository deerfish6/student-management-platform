import { Card, Button } from "antd";
import { useData } from "../../context/DataContext";
import { passRatePerSubject } from "../../mock/data";
import SimpleBarChart from "../../components/charts/SimpleBarChart";

export default function AdminDashboard() {
  const { students, exportCSV } = useData();
  const bars = passRatePerSubject(students).map((d) => ({ label: d.subject, value: d.rate }));
  return (
    <div className="space-y-4">
      <Card title="全校成绩及格率">
        <SimpleBarChart data={bars} />
      </Card>
      <Card>
        <Button type="primary" onClick={exportCSV}>
          一键导出成绩单（CSV）
        </Button>
      </Card>
    </div>
  );
}
