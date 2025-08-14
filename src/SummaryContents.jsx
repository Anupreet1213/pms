import React from "react";
import { Row, Col, Button, Card, Typography, Space, Tag } from "antd";
import { LinkOutlined } from "@ant-design/icons";

const { Text, Title, Link } = Typography;

const statusCards = [
  {
    title: "Total Issues",
    desc: "0 open, 0 closed",
    icon: <Tag color="blue">0</Tag>,
  },
  {
    title: "In Progress",
    desc: "Currently active",
    icon: <Tag color="purple">0</Tag>,
  },
  { title: "To Do", desc: "Awaiting start", icon: <Tag color="orange">0</Tag> },
  { title: "Done", desc: "Completed", icon: <Tag color="green">0</Tag> },
];

const SummaryContents = () => {
  return (
    <div style={{ padding: 24 }}>
      {/* Filter Button */}
      <Button type="default" style={{ marginBottom: 16 }}>
        Filter
      </Button>

      {/* Status metric cards */}
      <Row gutter={[16, 16]}>
        {statusCards.map(({ title, desc, icon }) => (
          <Col xs={24} sm={12} md={12} lg={6} key={title}>
            <Card size="small">
              <Space direction="vertical">
                <Text strong>{title}</Text>
                <Text type="secondary">{desc}</Text>
                {icon}
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Status overview + No activity */}
      <Row gutter={16} style={{ marginTop: 24 }}>
        {/* Status overview */}
        <Col xs={24} md={12}>
          <Card title="Status overview">
            <Text type="secondary">
              The status overview for this project will display here after you{" "}
              <Link>create some work items</Link>.
            </Text>

            <div style={{ marginTop: 20 }}>
              <Title level={3} style={{ margin: 0 }}>
                0
              </Title>
              <Text>Total work items</Text>
              <br />
              <Space size={[8, 4]} wrap>
                <Tag color="blue">Idea: 0</Tag>
                <Tag color="orange">To&nbsp;Do: 0</Tag>
                <Tag color="purple">In&nbsp;Progress: 0</Tag>
                <Tag color="green">In&nbsp;Review: 0</Tag>
                <Tag color="cyan">Done: 0</Tag>
              </Space>
            </div>
          </Card>
        </Col>

        {/* No activity */}
        <Col xs={24} md={12}>
          <Card>
            <div
              style={{
                textAlign: "center",
                padding: "40px 20px",
              }}
            >
              <img
                src="https://img.icons8.com/ios/100/checked--v1.png"
                alt="No activity"
                width={48}
              />
              <Title level={5} style={{ marginTop: 16 }}>
                No activity yet
              </Title>
              <Text>
                Create a few work items and invite some teammates to your
                project to see your project activity.
              </Text>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SummaryContents;
