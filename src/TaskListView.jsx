import React, { useState, useEffect } from "react";
import {
  Table,
  Tag,
  Typography,
  Input,
  Space,
  Button,
  Tooltip,
  Row,
  Col,
  Spin,
  Popconfirm,
  message,
} from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import TaskDetailsModal from "./TaskDetailsModal";
import { getActivity, getActivityById } from "./Services/services";
import dayjs from "dayjs";
const { Text } = Typography;

const statusColors = {
  idea: "default",
  inprogress: "blue",
  inreview: "orange",
  done: "green",
};

const priorityColors = {
  High: "red",
  Medium: "orange",
  Low: "green",
};

const TaskListView = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedTask, setSelectedTask] = useState(null);

  // Fetch activity list
  const fetchActivities = () => {
    const projId = sessionStorage.getItem("projId");
    if (!projId) {
      console.error("No projid found in sessionStorage");
      message.error("No project ID found");
      return;
    }

    setLoading(true);
    getActivity({ projectId: projId })
      .then((res) => {
        if (Array.isArray(res.data)) {
          const formattedData = res.data.map((item) => ({
            key: item.id,
            ticket: `ACT-${item.id}`,
            summary: item.activityName,
            status: item.activityStatus?.statusName,
            dueDate: item.targetEndDate
              ? new Date(item.targetEndDate).toLocaleDateString()
              : "",
            priority: item.activityPriority?.projectLevel || "Low",
          }));
          setData(formattedData);
        } else {
          console.error("Unexpected API format:", res);
          message.error("Unexpected data format");
        }
      })
      .catch((err) => {
        console.error("Error fetching activities:", err);
        message.error("Error fetching activities");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // Delete action
  const handleDelete = (taskId) => {
    console.log("Deleting task:", taskId);
    message.success(`Task ${taskId} deleted`);
    fetchActivities(); // Refresh data after deletion
  };

  // Fetch task details
  const fetchTaskDetails = async (taskId) => {
    setLoading(true);
    try {
      const res = await getActivityById(taskId);
      console.log("fetchTaskDetails API Response:", res); // Debug API response
      if (res && res.data) {
        const activity = res.data;
        const mappedTask = {
          id: activity.id || taskId,
          ticket: `ACT-${activity.id || taskId}`,
          taskName: activity.activityName || "",
          status: activity.activityStatus?.statusName || "",
          dueDate: activity.targetEndDate ? dayjs(activity.targetEndDate) : "",
          priority: activity.activityPriority?.priorityId || "Low",
          description: activity.description || "",
          estimatedHour: activity.estimatedHour || "",
          assignee: activity.activityMembers?.[0]?.employeeId || "",
        };
        console.log("Mapped Task:", mappedTask); // Debug mapped task
        return mappedTask;
      } else {
        message.error("Failed to fetch task details");
        return null;
      }
    } catch (err) {
      console.error("Error fetching task details:", err);
      message.error("Error loading task details");
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Edit action - fetch details and open modal
  const handleEditClick = async (task) => {
    if (!task?.key) {
      message.error("No task ID found");
      return;
    }

    console.log("handleEditClick triggered for task:", task.key); // Debug
    const mappedTask = await fetchTaskDetails(task.key);
    if (mappedTask) {
      console.log("Setting modal state:", {
        mappedTask,
        modalMode: "edit",
        isModalOpen: true,
      }); // Debug
      setSelectedTask(mappedTask);
      setModalMode("edit");
      setIsModalOpen(true);
    }
  };

  // Click row to trigger API call and navigate to TaskDetailsPage
  const handleRowClick = async (task, event) => {
    const isActionColumn = event.target
      .closest(".ant-table-cell")
      ?.classList.contains("ant-table-column-has-sorters");

    if (!task?.key) {
      message.error("No task ID found");
      return;
    }

    if (!isActionColumn) {
      console.log("handleRowClick triggered for task:", task.key); // Debug
      await fetchTaskDetails(task.key); // Call getActivityById without opening modal
      window.open(`/task/${task.key}`, "_blank"); // Navigate to task details
    }
  };

  const columns = [
    { title: "Key", dataIndex: "ticket", key: "ticket", width: 100 },
    { title: "Summary", dataIndex: "summary", key: "summary", width: 250 },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status) => (
        <Tag color={statusColors[status?.toLowerCase()] || "default"}>
          {status?.toUpperCase()}
        </Tag>
      ),
    },
    { title: "Due Date", dataIndex: "dueDate", key: "dueDate", width: 130 },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 120,
      render: (priority) => (
        <Tag color={priorityColors[priority] || "default"}>{priority}</Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      width: 120,
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button
              icon={<EditOutlined />}
              type="text"
              onClick={(e) => {
                e.stopPropagation();
                handleEditClick(record);
              }}
            />
          </Tooltip>
          <Popconfirm
            title="Delete Task"
            description="Are you sure you want to delete this task?"
            onConfirm={(e) => {
              e?.stopPropagation();
              handleDelete(record.key);
            }}
            onCancel={(e) => e?.stopPropagation()}
            okText="Yes"
            cancelText="No"
          >
            <Tooltip title="Delete">
              <Button
                icon={<DeleteOutlined />}
                type="text"
                danger
                onClick={(e) => e.stopPropagation()}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Space
        style={{
          marginBottom: 16,
          justifyContent: "space-between",
          width: "100%",
        }}
        direction="vertical"
      >
        <Row justify="space-between" align="middle">
          <Col>
            <Input.Search placeholder="Search list" style={{ width: 200 }} />
          </Col>
          <Col>
            <Space>
              <Button type="default">Filter</Button>
              <Button
                type="primary"
                onClick={() => {
                  console.log("Create Task clicked"); // Debug
                  setSelectedTask(null);
                  setModalMode("create");
                  setIsModalOpen(true);
                }}
              >
                Create Task
              </Button>
            </Space>
          </Col>
        </Row>
      </Space>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
          rowKey="key"
          scroll={{ x: "max-content" }}
          bordered
          onRow={(record) => ({
            onClick: (event) => handleRowClick(record, event),
            style: { cursor: "pointer" },
          })}
        />
      </Spin>

      <TaskDetailsModal
        open={isModalOpen}
        onClose={() => {
          console.log("Closing modal"); // Debug
          setIsModalOpen(false);
          setSelectedTask(null);
          fetchActivities();
        }}
        mode={modalMode}
        task={selectedTask}
      />
    </div>
  );
};

export default TaskListView;