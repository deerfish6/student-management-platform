import { Card, Col, Row, Statistic } from "antd";

const cards = [
  { title: "访问量", value: 12345 },
  { title: "用户数", value: 678 },
  { title: "销售额", value: 91234 },
  { title: "转化率", value: 3.6, suffix: "%" },
];

export default function Dashboard() {
  return (
    <Row gutter={[16, 16]}>
      {cards.map((c) => (
        <Col xs={24} sm={12} md={12} lg={6} key={c.title}>
          <Card>
            <Statistic title={c.title} value={c.value} suffix={c.suffix} />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
