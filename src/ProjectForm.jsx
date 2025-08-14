// import React, { useState, useEffect } from "react";
// import {
//   createKanbanProject,
//   priorityDropdown,
//   employeeDropdown,
// } from "./Services/services";
// import { useNavigate } from "react-router-dom";
// import "./CreatekanbanprojectForm.css"; 

// import {
//   Card,
//   Form,
//   Input,
//   Button,
//   Typography,
//   Select,
//   DatePicker,
//   Upload,
//   message,
//   Row,
//   Col,
//   Spin,
// } from "antd";
// import { InboxOutlined } from "@ant-design/icons";
// import dayjs from "dayjs";

// const { Title } = Typography;
// const { Option } = Select;
// const { Dragger } = Upload;

// const CreateKanbanProjectForm = () => {
//   const [form] = Form.useForm();
//   const [loading, setLoading] = useState(false);
//   const [priorityOptions, setPriorityOptions] = useState([]);
//   const [priorityLoading, setPriorityLoading] = useState(false);
//   const [employeeOptions, setEmployeeOptions] = useState([]);
//   const [employeeLoading, setEmployeeLoading] = useState(false);
//   const navigate = useNavigate();

//   const generateProjectKey = (name) => {
//     if (!name) return "";
//     return name
//       .split(" ")
//       .filter(Boolean)
//       .map((word) => word.charAt(0).toUpperCase())
//       .join("")
//       .slice(0, 4);
//   };

//   const onProjectNameChange = (e) => {
//     const name = e.target.value;
//     form.setFieldsValue({
//       projectKey: generateProjectKey(name),
//     });
//   };

//   useEffect(() => {
//     const fetchDropdowns = async () => {
//       try {
//         setPriorityLoading(true);
//         setEmployeeLoading(true);
//         const [priorityRes, employeeRes] = await Promise.all([
//           priorityDropdown(),
//           employeeDropdown(),
//         ]);
//         setPriorityOptions(priorityRes?.data || []);
//         setEmployeeOptions(employeeRes?.data || []);
//       } catch (error) {
//         console.error("Failed to fetch dropdowns", error);
//       } finally {
//         setPriorityLoading(false);
//         setEmployeeLoading(false);
//       }
//     };

//     fetchDropdowns();
//   }, []);

//   const onFinish = async (values) => {
//     setLoading(true);
//     try {
//       const formData = new FormData();

//       formData.append("ProjectName", values.projectName);
//       formData.append("description", values.description);
//       formData.append("assignedById", values.assignedBy);
//       formData.append("projectPriorityId", values.priority);
//       formData.append(
//         "budgetStartDate",
//         dayjs(values.startDate).format("YYYY-MM-DD")
//       );
//       formData.append(
//         "budgetEndDate",
//         dayjs(values.endDate).format("YYYY-MM-DD")
//       );
//       formData.append("responsible", values.responsible);
//       formData.append("projectmanager", values.manager);

//       // ✅ Use correct array key for multiple assignees
//       values.assignee.forEach((id) => {
//         formData.append("MemberId", id);
//       });
//       // formData.append("MemberIds", JSON.stringify(values.assignee))

// const iconFile = values.Icon?.fileList?.[0]?.originFileObj;
// if (iconFile) {
//   formData.append("ProjectIcon", iconFile);
// }


//       const files = values.attachment?.fileList || [];
//       files.forEach((file) => {
//         formData.append("attachments", file.originFileObj);
//       });

//       await createKanbanProject(formData);
//       message.success(`Project "${values.projectName}" created!`);
//       form.resetFields();
//       navigate("/landingPage");
//     } catch (error) {
//       console.error("API Error:", error);
//       message.error("Failed to create project.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="create-project-container">
//       <Card
//         title={<Title level={4}>Create New Project</Title>}
//         className="create-project-card"
//         style={{ maxWidth: 800, margin: "auto" }}
//       >
//         <Form
//           form={form}
//           layout="vertical"
//           onFinish={onFinish}
//           initialValues={{}}
//         >
//           <Form.Item
//             label="Project Name"
//             name="projectName"
//             rules={[{ required: true, message: "Please enter project name" }]}
//           >
//             <Input onChange={onProjectNameChange} />
//           </Form.Item>

//           <Form.Item
//             label="Description"
//             name="description"
//             rules={[{ required: true, message: "Please enter a description" }]}
//           >
//             <Input.TextArea rows={3} />
//           </Form.Item>

//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item
//                 label="Priority"
//                 name="priority"
//                 rules={[{ required: true, message: "Please select priority" }]}
//               >
//                 {priorityLoading ? (
//                   <Spin />
//                 ) : (
//                   <Select placeholder="Select priority">
//                     {priorityOptions.map((priority) => (
//                       <Option
//                         key={priority.priorityId}
//                         value={priority.priorityId}
//                       >
//                         {priority.projectLevel}
//                       </Option>
//                     ))}
//                   </Select>
//                 )}
//               </Form.Item>
//             </Col>

//             <Col span={12}>
//               <Form.Item
//                 label="Assigned By"
//                 name="assignedBy"
//                 rules={[{ required: true, message: "Select assigned by" }]}
//               >
//                 {employeeLoading ? (
//                   <Spin />
//                 ) : (
//                   <Select placeholder="Select assigner">
//                     {employeeOptions.map((emp) => (
//                       <Option key={emp.id} value={emp.id}>
//                         {emp.employeeName}
//                       </Option>
//                     ))}
//                   </Select>
//                 )}
//               </Form.Item>
//             </Col>
//           </Row>

//           <Form.Item
//             label="Assignee(s)"
//             name="assignee"
//             rules={[
//               { required: true, message: "Select at least one assignee" },
//             ]}
//           >
//             {employeeLoading ? (
//               <Spin />
//             ) : (
//               <Select
//                 mode="multiple"
//                 placeholder="Select assignee(s)"
//                 allowClear
//               >
//                 {employeeOptions.map((emp) => (
//                   <Option key={emp.id} value={emp.id}>
//                     {emp.employeeName}
//                   </Option>
//                 ))}
//               </Select>
//             )}
//           </Form.Item>

//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item
//                 label="Start Date"
//                 name="startDate"
//                 rules={[{ required: true, message: "Select a start date" }]}
//               >
//                 <DatePicker style={{ width: "100%" }} />
//               </Form.Item>
//             </Col>

//             <Col span={12}>
//               <Form.Item
//                 label="End Date"
//                 name="endDate"
//                 rules={[{ required: true, message: "Select an end date" }]}
//               >
//                 <DatePicker style={{ width: "100%" }} />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Form.Item
//             label="Team Lead"
//             name="responsible"
//             rules={[{ required: true, message: "Team Lead is required" }]}
//           >
//             <Input placeholder="Team Lead" />
//           </Form.Item>

//           <Form.Item
//             label="Project Manager"
//             name="manager"
//             rules={[{ required: true, message: "Enter Project Manager" }]}
//           >
//             <Input placeholder="Project Manager" />
//           </Form.Item>

//           <Form.Item
//             label="Project Icon"
//             name="Icon"
//             rules={[
//               { required: true, message: "Please upload a project icon" },
//             ]}
//           >
//             <Upload
//               name="icon"
//               listType="picture"
//               accept=".jpg,.jpeg,.png"
//               beforeUpload={() => false}
//               maxCount={1}
//             >
//               <Button>Select JPG/PNG Icon</Button>
//             </Upload>
//           </Form.Item>

//           <Form.Item label="Attachment" name="attachment">
//             <Dragger
//               name="files"
//               multiple
//               beforeUpload={() => false}
//               maxCount={3}
//             >
//               <p className="ant-upload-drag-icon">
//                 <InboxOutlined />
//               </p>
//               <p className="ant-upload-text">
//                 Click or drag file to this area to upload
//               </p>
//               <p className="ant-upload-hint">You can upload up to 3 files.</p>
//             </Dragger>
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" loading={loading} block>
//               Create Project
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// export default CreateKanbanProjectForm;




import React, { useState, useEffect } from "react";
import {
  createKanbanProject,
  priorityDropdown,
  employeeDropdown,
} from "./Services/services";
import {
  Modal,
  Form,
  Input,
  Button,
  Typography,
  Select,
  DatePicker,
  Upload,
  message,
  Row,
  Col,
  Spin,
} from "antd";
import { InboxOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Title } = Typography;
const { Option } = Select;
const { Dragger } = Upload;

const CreateKanbanProjectModal = ({ open, onClose }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [priorityOptions, setPriorityOptions] = useState([]);
  const [priorityLoading, setPriorityLoading] = useState(false);
  const [employeeOptions, setEmployeeOptions] = useState([]);
  const [employeeLoading, setEmployeeLoading] = useState(false);

  const generateProjectKey = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase())
      .join("")
      .slice(0, 4);
  };

  const onProjectNameChange = (e) => {
    const name = e.target.value;
    form.setFieldsValue({
      projectKey: generateProjectKey(name),
    });
  };

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        setPriorityLoading(true);
        setEmployeeLoading(true);
        const [priorityRes, employeeRes] = await Promise.all([
          priorityDropdown(),
          employeeDropdown(),
        ]);
        setPriorityOptions(priorityRes?.data || []);
        setEmployeeOptions(employeeRes?.data || []);
      } catch (error) {
        console.error("Failed to fetch dropdowns", error);
      } finally {
        setPriorityLoading(false);
        setEmployeeLoading(false);
      }
    };

    if (open) {
      fetchDropdowns();
    }
  }, [open]);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("ProjectName", values.projectName);
      formData.append("description", values.description);
      formData.append("assignedById", values.assignedBy);
      formData.append("projectPriorityId", values.priority);
      formData.append(
        "budgetStartDate",
        dayjs(values.startDate).format("YYYY-MM-DD")
      );
      formData.append(
        "budgetEndDate",
        dayjs(values.endDate).format("YYYY-MM-DD")
      );
      formData.append("responsible", values.responsible);
      formData.append("projectmanager", values.manager);

      values.assignee.forEach((id) => {
        formData.append("MemberId", id);
      });

      const iconFile = values.Icon?.fileList?.[0]?.originFileObj;
      if (iconFile) {
        formData.append("ProjectIcon", iconFile);
      }

      const files = values.attachment?.fileList || [];
      files.forEach((file) => {
        formData.append("attachments", file.originFileObj);
      });

      await createKanbanProject(formData);
      message.success(`Project "${values.projectName}" created!`);
      form.resetFields();
      onClose(); // ✅ Only close modal
    } catch (error) {
      console.error("API Error:", error);
      message.error("Failed to create project.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Create New Project"
      open={open}
      onCancel={onClose}
      footer={null}
      width={900}
      bodyStyle={{ maxHeight: "70vh", overflowY: "auto", padding: 24 }}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Project Name"
          name="projectName"
          rules={[{ required: true, message: "Please enter project name" }]}
        >
          <Input onChange={onProjectNameChange} />
        </Form.Item>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: "Please enter a description" }]}
        >
          <Input.TextArea rows={3} />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Priority"
              name="priority"
              rules={[{ required: true, message: "Please select priority" }]}
            >
              {priorityLoading ? (
                <Spin />
              ) : (
                <Select placeholder="Select priority">
                  {priorityOptions.map((priority) => (
                    <Option
                      key={priority.priorityId}
                      value={priority.priorityId}
                    >
                      {priority.projectLevel}
                    </Option>
                  ))}
                </Select>
              )}
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="Assigned By"
              name="assignedBy"
              rules={[{ required: true, message: "Select assigned by" }]}
            >
              {employeeLoading ? (
                <Spin />
              ) : (
                <Select placeholder="Select assigner">
                  {employeeOptions.map((emp) => (
                    <Option key={emp.id} value={emp.id}>
                      {emp.employeeName}
                    </Option>
                  ))}
                </Select>
              )}
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="Assignee(s)"
          name="assignee"
          rules={[{ required: true, message: "Select at least one assignee" }]}
        >
          {employeeLoading ? (
            <Spin />
          ) : (
            <Select mode="multiple" placeholder="Select assignee(s)">
              {employeeOptions.map((emp) => (
                <Option key={emp.id} value={emp.id}>
                  {emp.employeeName}
                </Option>
              ))}
            </Select>
          )}
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Start Date"
              name="startDate"
              rules={[{ required: true, message: "Select a start date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="End Date"
              name="endDate"
              rules={[{ required: true, message: "Select an end date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="Team Lead"
          name="responsible"
          rules={[{ required: true, message: "Team Lead is required" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Project Manager"
          name="manager"
          rules={[{ required: true, message: "Enter Project Manager" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Project Icon"
          name="Icon"
          rules={[{ required: true, message: "Upload a project icon" }]}
        >
          <Upload
            name="icon"
            listType="picture"
            accept=".jpg,.jpeg,.png"
            beforeUpload={() => false}
            maxCount={1}
          >
            <Button>Select JPG/PNG Icon</Button>
          </Upload>
        </Form.Item>

        <Form.Item label="Attachment" name="attachment">
          <Dragger
            name="files"
            multiple
            beforeUpload={() => false}
            maxCount={3}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag file to this area to upload
            </p>
            <p className="ant-upload-hint">You can upload up to 3 files.</p>
          </Dragger>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Create Project
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateKanbanProjectModal;
