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
  Space,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import {
  postActivity,
  priorityDropdown,
  employeeDropdown,
  getProjectbyId,
  postActivitybyId, // ✅ using this instead now
} from "./Services/services";

const { Title, Text } = Typography;
const { Option } = Select;

const statusOptions = [
  { label: "TO DO", value: "TO_DO", color: "blue" },
  { label: "IN PROGRESS", value: "IN_PROGRESS", color: "gold" },
  { label: "IN REVIEW", value: "IN_REVIEW", color: "purple" },
  { label: "DONE", value: "DONE", color: "green" },
];

const TaskDetailsModal = ({ open, onClose, task = {}, onSave, mode }) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [projectIcon, setProjectIcon] = useState(null);
  const [employeeOptions, setEmployeeOptions] = useState([]);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [projectDetails, setProjectDetails] = useState({});
  const [activityId, setActivityId] = useState(null);

  // const handleEditClick = (task) => {
  //   if (!task?.key) {
  //     message.error("No task ID found");
  //     return;
  //   }

  //   setActivityId(task.key); // store the activity id
  //   form.setFieldsValue({
  //     taskName: task.ActivityName,
  //     description: task.Description,
  //     dueDate: dayjs(task.TargetEndDate),
  //     priority: task.ActivityPriorityId,
  //     assignee: task.Members,
  //     status: task.Status,
  //     estimatedHour: task.EstimatedHour,
  //   });
  // };

  const projId = parseInt(sessionStorage.getItem("projId"), 10);
  const empId = parseInt(sessionStorage.getItem("empId"), 10);

  useEffect(() => {
    if (mode === "edit") {
      
      form.setFieldsValue(task);
    }
  }, [mode, open, task, form]);
  console.log("qqqqqqqqqqq", task);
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

    const fetchProjectDetails = async () => {
      try {
        const res = await getProjectbyId(projId);
        if (res?.data) setProjectDetails(res.data);
      } catch (err) {
        console.error("Error fetching project details", err);
        message.error("Failed to load project details");
      }
    };

    if (open) {
      fetchDropdowns();
      if (projId) fetchProjectDetails();

      if (mode !== "edit") {
        form.resetFields();
      }
      setFileList([]);
      setProjectIcon(null);
    }
  }, [open, projId, form, mode]);

  const clearFormData = () => {
    form.resetFields();
    setFileList([]);
    setProjectIcon(null);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      const formData = new FormData();

      formData.append("ActivityName", values.taskName);
      formData.append("Description", values.description || "");
      formData.append("TargetEndDate", values.dueDate.format("YYYY-MM-DD"));
      formData.append("ActivityPriorityId", values.priority);
      formData.append("Members", parseInt(values.assignee));
      formData.append("ProjectId", projId);
      formData.append("Status", values.status);
      formData.append("EstimatedHour", values.estimatedHour || 0);

      fileList.forEach((file) => {
        formData.append("attachments", file.originFileObj);
      });

      if (projectIcon) {
        formData.append("projectIcon", projectIcon);
      }

      await postActivity(formData);
      message.success("Task saved successfully");
      if (onSave) onSave(values);

      clearFormData();
      onClose();
    } catch (error) {
      console.error("Save failed", error);
      message.error("Please complete all required fields");
    }
  };

  const handleUpdate = async () => {
    try {
      const values = await form.validateFields();

      const formData = new FormData();

      formData.append("Id", task.id);
      formData.append("ActivityName", values.taskName);
      formData.append("Description", values.description || "");
      formData.append("TargetEndDate", values.dueDate.format("YYYY-MM-DD"));
      formData.append("ActivityPriorityId", values.priority);
      formData.append("Members", parseInt(values.assignee));
      formData.append("ProjectId", projId);
      formData.append("UpdatedBy", empId);
      // formData.append("Status", values.status);
      formData.append("EstimatedHour", values.estimatedHour || 0);

      fileList.forEach((file) => {
        formData.append("attachments", file.originFileObj);
      });

      if (projectIcon) {
        formData.append("projectIcon", projectIcon);
      }

      if (!task?.id) {
        message.error("Task ID is missing for update");
        return;
      }

      await postActivitybyId(task.id, formData); // ✅ calling correct API now
      message.success("Task updated successfully");
      if (onSave) onSave(values);

      clearFormData();
      onClose();
    } catch (error) {
      console.error("Update failed", error);
      message.error("Please complete all required fields");
    }
  };

  const handleSaveAndCreateNew = async () => {
    try {
      const values = await form.validateFields();
      const formData = new FormData();

      formData.append("ActivityName", values.taskName);
      formData.append("Description", values.description || "");
      formData.append("TargetEndDate", values.dueDate.format("YYYY-MM-DD"));
      formData.append("ActivityPriorityId", values.priority);
      formData.append("Members", parseInt(values.assignee));
      formData.append("ProjectId", projId);
      formData.append("Status", values.status);
      formData.append("EstimatedHour", +values.estimatedHour || 0);

      fileList.forEach((file) => {
        formData.append("attachments", file.originFileObj);
      });

      if (projectIcon) {
        formData.append("projectIcon", projectIcon);
      }

      await postActivity(formData);
      message.success("Task saved successfully");

      clearFormData();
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

  const handleClose = () => {
    clearFormData();
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={
        mode === "edit"
          ? [
              <Button key="cancel" type="primary" onClick={handleClose}>
                Cancel
              </Button>,
              <Button key="update" type="primary" onClick={handleUpdate}>
                Update
              </Button>,
            ]
          : [
              <Button key="cancel" type="primary" onClick={handleClose}>
                Cancel
              </Button>,
              <Button key="save" type="primary" onClick={handleSave}>
                Save Task
              </Button>,
              <Button
                key="saveNew"
                type="primary"
                onClick={handleSaveAndCreateNew}
              >
                Save & Create New
              </Button>,
            ]
      }
      width={900}
      bodyStyle={{ padding: 24, height: "75vh", overflowY: "auto" }}
    >
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={4} style={{ marginBottom: 0 }}>
            {mode === "edit" ? "Edit Task" : "Create Task"}
          </Title>
        </Col>
      </Row>

      <Row gutter={24}>
        <Col span={16}>
          <Form
            form={form}
            layout="vertical"
            initialValues={{
              taskName: "",
              description: "",
              dueDate: dayjs(),
              priority: "",
              assignee: "",
              estimatedHour: "1",
              status: "TO_DO",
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
                  rules={[{ required: true, message: "Due date is required" }]}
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

            <Form.Item
              name="attachments"
              label="Attachments"
              
             
              valuePropName="fileList"
              getValueFromEvent={(e) =>
                Array.isArray(e) ? e : e && e.fileList
              }
            >
              <Upload
                fileList={fileList}
                onChange={({ fileList }) => setFileList(fileList)}
                beforeUpload={() => false}
                multiple
              >
                <Button icon={<UploadOutlined />}>Upload Files</Button>
              </Upload>
            </Form.Item>

            <Form.Item
              name="assignee"
              label="Assignee"
              rules={[{ required: true, message: "Assignee is required" }]}
            >
              <Select placeholder="Select assignee">
                {employeeOptions.map((emp) => (
                  <Option key={emp.id} value={emp.id}>
                    {emp.employeeName}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="estimatedHour" label="Estimated Hour (in hour)">
              <Input
                placeholder="Enter estimated hours"
                type="number"
                min={0}
              />
            </Form.Item>
          </Form>
        </Col>

        <Col span={8}>
          <Title level={5}>Details</Title>
          <Space direction="vertical" size="small">
            <Text strong>
              Project Name: <Text>{projectDetails?.projectTitle || "—"}</Text>
            </Text>

            <Text strong>
              Description: <Text>{projectDetails?.description || "—"}</Text>
            </Text>

            <Text strong>
              Team Lead:{" "}
              <Tag color="orange">{projectDetails?.responsible || "—"}</Tag>
            </Text>

            <Text strong>
              Project Manager:{" "}
              <Tag color="blue">{projectDetails?.projectmanager || "—"}</Tag>
            </Text>

            <Text strong>
              Due Date:{" "}
              <Text>
                {projectDetails?.budgetEndDate
                  ? dayjs(projectDetails.budgetEndDate).format("DD MMM YYYY")
                  : "—"}
              </Text>
            </Text>
          </Space>
        </Col>
      </Row>
    </Modal>
  );
};

export default TaskDetailsModal;
