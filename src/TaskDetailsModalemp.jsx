import React, { useState, useEffect } from "react";
import {
  Modal,
  Row,
  Col,
  Typography,
  Select,
  Input,
  Upload,
  Button,
  Form,
  DatePicker,
  message,
  Tag,
  Avatar,
  List,
} from "antd";
import { UploadOutlined, UserOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import {
  postActivity,
  priorityDropdown,
  employeeDropdown,
} from "./Services/services";

dayjs.extend(relativeTime);

const { Title, Text } = Typography;
const { Option } = Select;

const statusOptions = [
  { label: "TO DO", value: "TO_DO", color: "blue" },
  { label: "IN PROGRESS", value: "IN_PROGRESS", color: "gold" },
  { label: "IN REVIEW", value: "IN_REVIEW", color: "purple" },
  { label: "DONE", value: "DONE", color: "green" },
];

const TaskDetailsModal1 = ({ open, onClose, task = {}, onSave }) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [projectIcon, setProjectIcon] = useState(null);
  const [employeeOptions, setEmployeeOptions] = useState([]);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const projId = parseInt(sessionStorage.getItem("projId"), 10);

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const [empRes, priorityRes] = await Promise.all([
          employeeDropdown(),
          priorityDropdown(),
        ]);
        if (empRes?.data) setEmployeeOptions(empRes.data);
        if (priorityRes?.data) setPriorityOptions(priorityRes.data);
      } catch (err) {
        message.error("Failed to fetch dropdowns");
      }
    };
    if (open) fetchDropdowns();
  }, [open]);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const formData = new FormData();

      formData.append("ActivityName", values.taskName);
      formData.append("Description", values.description || "");
      formData.append("TargetEndDate", values.dueDate.format("YYYY-MM-DD"));
      formData.append("ActivityPriorityId", values.priority);
      formData.append("Members", parseInt(values.assignee));
      formData.append("ProjectId", parseInt(projId));
      formData.append("Status", values.status);
      formData.append("Comments", values.comments || "");

      fileList.forEach((file) => {
        formData.append("attachments", file.originFileObj);
      });

      if (projectIcon) {
        formData.append("projectIcon", projectIcon);
      }

      await postActivity(formData);
      message.success("Task saved successfully");
      if (onSave) onSave(values);
      onClose();
    } catch (error) {
      console.error("Save failed", error);
      message.error("Please complete all required fields");
    }
  };

  const handleProjectIconChange = ({ file }) => {
    const reader = new FileReader();
    reader.onload = () => setProjectIcon(file);
    reader.readAsDataURL(file);
    return false;
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        text: newComment,
        time: dayjs(),
        author: "Pulkit Kumar",
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={[
        <Button key="cancel" type="primary" danger onClick={onClose}>
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={handleSave}>
          Save Task
        </Button>,
      ]}
      width={1000}
      bodyStyle={{ padding: 24, height: "75vh" }}
    >
      <Row gutter={24}>
        {/* Left Section */}
        <Col span={16}>
          <div
            style={{ maxHeight: "68vh", overflowY: "auto", paddingRight: 8 }}
          >
            <Title level={4}>Create / Edit Task</Title>
            <Form
              form={form}
              layout="vertical"
              initialValues={{
                taskName: task?.title || "",
                description: task?.description || "",
                dueDate: task?.dueDate ? dayjs(task.dueDate) : dayjs(),
                priority: task?.priority || "",
                assignee: task?.assignee || "",
                comments: "",
              }}
            >
              <Form.Item
                name="taskName"
                label="Task Name"
                rules={[{ required: true, message: "Task name is required" }]}
              >
                <Input placeholder="Enter task name" />
              </Form.Item>

              <Form.Item name="description" label="Description">
                <Input.TextArea
                  placeholder="Add a detailed description..."
                  autoSize={{ minRows: 3, maxRows: 6 }}
                />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="dueDate"
                    label="Due Date"
                    rules={[
                      { required: true, message: "Due date is required" },
                    ]}
                  >
                    <DatePicker style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="priority" label="Priority">
                    <Select placeholder="Select priority">
                      {priorityOptions.map((p) => (
                        <Option key={p.priorityId} value={p.priorityId}>
                          {p.projectLevel}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="Attachments">
                <Upload
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  beforeUpload={() => false}
                >
                  <Button icon={<UploadOutlined />}>Upload Files</Button>
                </Upload>
              </Form.Item>

              <Form.Item name="assignee" label="Assignee">
                <Select placeholder="Select assignee">
                  {employeeOptions.map((emp) => (
                    <Option key={emp.id} value={emp.id}>
                      {emp.employeeName}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="consumedHours" label="Consumed Hours">
                    <Input type="number" min={0} placeholder="Consumed hours" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="remainingHours" label="Remaining Hours">
                    <Input
                      type="number"
                      min={0}
                      placeholder="Remaining hours"
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="comments" label="Add a Comment">
                <Input.TextArea
                  placeholder="Add comments..."
                  autoSize={{ minRows: 2 }}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onPressEnter={handleAddComment}
                />
                <Button
                  type="primary"
                  onClick={handleAddComment}
                  style={{ marginTop: 8 }}
                >
                  Comment
                </Button>
              </Form.Item>

              <List
                header={<b>Comments</b>}
                dataSource={comments}
                locale={{ emptyText: "No comments yet" }}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar icon={<UserOutlined />} />}
                      title={
                        <span>
                          {item.author}{" "}
                          <span style={{ fontSize: 12, color: "#999" }}>
                            • {item.time.fromNow()}
                          </span>
                        </span>
                      }
                      description={item.text}
                    />
                  </List.Item>
                )}
              />
            </Form>
          </div>
        </Col>

        {/* Right Section */}
        <Col span={8}>
          <div style={{ maxHeight: "68vh", overflowY: "auto", paddingLeft: 8 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 16,
                marginRight: 103,
              }}
            >
              <Form
                form={form}
                layout="inline"
                initialValues={{ status: task?.status || "TO_DO" }}
              >
                <Form.Item name="status">
                  <Select
                    style={{ width: 160 }}
                    dropdownMatchSelectWidth={false}
                    size="middle"
                  >
                    {statusOptions.map((status) => (
                      <Option key={status.value} value={status.value}>
                        <Tag color={status.color} style={{ margin: 0 }}>
                          {status.label}
                        </Tag>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Form>
            </div>

            <Title level={5}>Project Info</Title>
            <Form layout="vertical" form={form}>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Project Name:</Text>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Description:</Text>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Team Lead:</Text>{" "}
                <Tag color="orange">Not Assigned</Tag>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Project Manager:</Text>{" "}
                <Tag color="blue">Pulkit Kumar</Tag>
              </div>
              <div style={{ marginBottom: 16 }}>
                <Text strong>Due Date:</Text>
              </div>
            </Form>
          </div>
        </Col>
      </Row>
    </Modal>
  );
};

export default TaskDetailsModal1;





