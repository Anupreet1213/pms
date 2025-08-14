import React, { useState } from "react";
import { Calendar, Select, Row, Col, Badge, Typography, Card } from "antd";
import dayjs from "dayjs";

const { Option } = Select;
const { Title } = Typography;

const sampleData = [
  {
    date: "2025-07-18",
    title: "Finish UI Design",
    status: "In Progress",
    assignee: "Pulkit",
  },
  {
    date: "2025-07-22",
    title: "Submit Sprint Report",
    status: "Done",
    assignee: "Anjali",
  },
];

const getListData = (value) => {
  return sampleData.filter((item) => value.format("YYYY-MM-DD") === item.date);
};

const CalendarView = () => {
  const [statusFilter, setStatusFilter] = useState("All");
  const [assigneeFilter, setAssigneeFilter] = useState("All");

  const dateCellRender = (value) => {
    const listData = getListData(value).filter((item) => {
      return (
        (statusFilter === "All" || item.status === statusFilter) &&
        (assigneeFilter === "All" || item.assignee === assigneeFilter)
      );
    });

    return (
      <ul className="events" style={{ listStyle: "none", padding: 0 }}>
        {listData.map((item, index) => (
          <li key={index}>
            <Badge
              status={item.status === "Done" ? "success" : "processing"}
              text={item.title}
            />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <Card style={{ margin: "24px" }}>
      <Title level={4}>Project Calendar</Title>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col>
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
          >
            <Option value="All">All Status</Option>
            <Option value="In Progress">In Progress</Option>
            <Option value="Done">Done</Option>
          </Select>
        </Col>
        <Col>
          <Select
            value={assigneeFilter}
            onChange={setAssigneeFilter}
            style={{ width: 150 }}
          >
            <Option value="All">All Assignees</Option>
            <Option value="Pulkit">Pulkit</Option>
            <Option value="Anjali">Anjali</Option>
          </Select>
        </Col>
      </Row>
      <Calendar dateCellRender={dateCellRender} fullscreen />
    </Card>
  );
};

export default CalendarView;
