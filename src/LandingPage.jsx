import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Layout,
  Menu,
  Avatar,
  Input,
  Button,
  Typography,
  Row,
  Col,
  Card,
  Space,
  Tabs,
  Tag,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  UserOutlined,
  ProjectOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  CalendarOutlined,
} from "@ant-design/icons";

import "antd/dist/reset.css";
import TaskTracker from "./TicketsTracker";
import CalendarView from "./CalenderView";
import TaskListView from "./TaskListView";
import CreateKanbanProjectModal from "./ProjectForm"; // ✅ import the modal

const { Header, Sider, Content } = Layout;
const { Title, Text, Link } = Typography;

export default function LandingPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [modalVisible, setModalVisible] = useState(false); // ✅ modal state

  const navigate = useNavigate();

  const statusCards = [
    {
      title: "0 completed",
      desc: "in the last 7 days",
      icon: <CheckCircleOutlined style={{ fontSize: 22, color: "#52c41a" }} />,
    },
    {
      title: "0 updated",
      desc: "in the last 7 days",
      icon: <ClockCircleOutlined style={{ fontSize: 22, color: "#faad14" }} />,
    },
    {
      title: "0 created",
      desc: "in the last 7 days",
      icon: <FileTextOutlined style={{ fontSize: 22, color: "#1890ff" }} />,
    },
    {
      title: "0 due soon",
      desc: "in the next 7 days",
      icon: <CalendarOutlined style={{ fontSize: 22, color: "#eb2f96" }} />,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={220}
        style={{ background: "#f4f5f7" }}
      >
        <div
          style={{
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            paddingLeft: collapsed ? 0 : 16,
            fontWeight: 600,
            fontSize: 18,
          }}
        >
          {collapsed ? "J" : "V2"}
        </div>

        <Menu
          mode="inline"
          defaultSelectedKeys={["kanban"]}
          style={{ border: "none" }}
        >
          <Menu.Item key="for-you">For you</Menu.Item>
          <Menu.Item key="recent">Recent</Menu.Item>
          <Menu.Item key="starred">Starred</Menu.Item>
          <Menu.Item key="apps">Apps</Menu.Item>
          <Menu.Item key="plans">Plans</Menu.Item>

          <Menu.SubMenu key="projects" title="Projects">
            <Menu.Item key="kanban" icon={<ProjectOutlined />}>
              Project
            </Menu.Item>
            <Menu.Item key="all">View all projects</Menu.Item>
          </Menu.SubMenu>

          <Menu.Item key="teams">Teams</Menu.Item>
        </Menu>
      </Sider> */}

      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={220}
        style={{ background: "#f4f5f7" }}
      >
        <div
          style={{
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            paddingLeft: collapsed ? 0 : 16,
          }}
        >
          {collapsed ? (
            <img src="/v2-logo.jpeg" alt="V2" style={{ width: 32 }} />
          ) : (
            <img
              src="/v2-logo.jpeg"
              alt="V2"
              style={{ width: 50, paddingLeft: 8 }}
            />
          )}
        </div>

        <Menu
          mode="inline"
          defaultSelectedKeys={["kanban"]}
          style={{ border: "none" }}
        >
          <Menu.Item key="for-you">For you</Menu.Item>
          <Menu.Item key="recent">Recent</Menu.Item>
          <Menu.Item key="starred">Starred</Menu.Item>
          <Menu.Item key="apps">Apps</Menu.Item>
          <Menu.Item key="plans">Plans</Menu.Item>

          <Menu.SubMenu key="projects" title="Projects">
            <Menu.Item key="kanban" icon={<ProjectOutlined />}>
              Project
            </Menu.Item>
            <Menu.Item key="all">View all projects</Menu.Item>
          </Menu.SubMenu>

          <Menu.Item key="teams">Teams</Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header
          style={{
            background: "#fff",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Space>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
            />
            <Input
              placeholder="Search"
              prefix={<SearchOutlined />}
              style={{ width: 800 }}
            />
          </Space>

          <Space>
            <Button
              icon={<PlusOutlined />}
              type="primary"
              onClick={() => setModalVisible(true)} // ✅ show modal
            >
              Create
            </Button>
            <Avatar icon={<UserOutlined />} />
          </Space>
        </Header>

        <Content style={{ padding: "24px", backgroundColor: "#ffffff " }}>
          <Title level={4} style={{ marginBottom: 0 }}>
            Project
          </Title>

          <Tabs defaultActiveKey="summary" style={{ marginTop: 8 }}>
            <Tabs.TabPane tab="List" key="2">
              <TaskListView />
            </Tabs.TabPane>
            <Tabs.TabPane tab="Board" key="3">
              <TaskTracker />
           </Tabs.TabPane>
          </Tabs>

          <Button type="default" style={{ marginBottom: 16 }}>
            Filter
          </Button>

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

          <Row gutter={16} style={{ marginTop: 24 }}>
            <Col xs={24} md={12}>
              <Card title="Status overview">
                <Text type="secondary">
                  The status overview for this project will display here after
                  you <Link>create some work items</Link>.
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

            <Col xs={24} md={12}>
              <Card>
                <div style={{ textAlign: "center", padding: "40px 20px" }}>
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
        </Content>
      </Layout>

      {/* ✅ Create Project Modal */}
      <CreateKanbanProjectModal
        open={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </Layout>
  );
}
