// import React, { useEffect, useState } from "react";
// import {
//   Row,
//   Col,
//   Card,
//   Input,
//   Button,
//   Typography,
//   Select,
//   List,
//   Avatar,
//   Tabs,
//   Form,
//   Space,
//   Upload,
//   message,
// } from "antd";
// import {
//   UserOutlined,
//   ProfileOutlined,
//   UploadOutlined,
//   DeleteOutlined,
//   EditOutlined,
//   CheckOutlined,
//   CloseOutlined,
// } from "@ant-design/icons";
// import { useParams } from "react-router-dom";
// import {
//   getActivityById,
//   getstatus,
//   postActivityStatusbyid,
//   postActivityAttachmentsbyid,
// } from "./Services/services";

// const { TextArea } = Input;
// const { Title, Text } = Typography;
// const { TabPane } = Tabs;

// const TaskDetailsPage = () => {
//   const [form] = Form.useForm();

//   const [comments, setComments] = useState([
//     { id: 1, text: "Figure 1", time: new Date().toLocaleString() },
//     { id: 2, text: "Figure 2", time: new Date().toLocaleString() },
//     { id: 3, text: "Figure 3", time: new Date().toLocaleString() },
//     { id: 4, text: "Figure 4", time: new Date().toLocaleString() },
//   ]);
//   const [data, setData] = useState(null);
//   const [statusOptions, setStatusOptions] = useState([]);
//   const [fileList, setFileList] = useState([]); // State for uploaded files
//   const param = useParams();

//   const [newComment, setNewComment] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [editingText, setEditingText] = useState("");

//   const handleAddComment = () => {
//     if (newComment.trim()) {
//       const newEntry = {
//         id: Date.now(),
//         text: newComment,
//         time: new Date().toLocaleString(),
//       };
//       setComments([newEntry, ...comments]);
//       setNewComment("");
//     }
//   };

//   const handleDeleteComment = (id) => {
//     setComments(comments.filter((comment) => comment.id !== id));
//   };

//   const handleEditComment = (id, text) => {
//     setEditingId(id);
//     setEditingText(text);
//   };

//   const handleSaveEdit = (id) => {
//     setComments(
//       comments.map((comment) =>
//         comment.id === id ? { ...comment, text: editingText } : comment
//       )
//     );
//     setEditingId(null);
//     setEditingText("");
//   };

//   const handleCancelEdit = () => {
//     setEditingId(null);
//     setEditingText("");
//   };

//   const historyData = [
//     { date: "Created Date", by: "Created By", status: "Pending" },
//     { date: "Action Date", by: "Action By", status: "In Dev" },
//     { date: "Action Date", by: "Action By", status: "In QA" },
//     { date: "Action Date", by: "Action By", status: "Done" },
//     { date: "Action Date", by: "Action By", status: "Under Deployment" },
//   ];

//   useEffect(() => {
//     const loadTask = async () => {
//       const mappedTask = await getActivityById(param.id);
//       if (mappedTask) {
//         setData(mappedTask?.data);
//         form.setFieldsValue({
//           activityMemberId: mappedTask?.data?.activityMembers[0]?.employeeName,
//           activityStatusId: mappedTask?.data?.activityStatus?.id,
//           estimatedHour: mappedTask?.data?.estimatedHour,
//           // consumedHour: 0,
//         });
//       }
     
//     };

//     loadTask();
//   }, [param.id]);

//   useEffect(() => {
//     const loadStatuses = async () => {
//       try {
//         const response = await getstatus();
//         const statuses = Array.isArray(response.data)
//           ? response.data.map((s) => ({ label: s.statusName, value: s.id }))
//           : [];

//         setStatusOptions(statuses);
//       } catch (error) {
//         console.error("Failed to fetch statuses:", error);
//         setStatusOptions([
//           { label: "Pending", value: "Pending" },
//           { label: "In Dev", value: "In Dev" },
//           { label: "In QA", value: "In QA" },
//           { label: "Done", value: "Done" },
//         ]);
//       }
//     };

//     loadStatuses();
//   }, []);

//   const handleSaveStatus = async (values) => {
//     const payload = {
//       activityId: param.id,
//       activityStatusId: values.activityStatusId,
//       activityMemberId: data.activityMembers[0].id,
//       estimatedHour: values.estimatedHour,
//       consumedHour: values.consumedHour || 0,
//       remainingHour: values.remainingHour || 0,
//     };
    
//     try {
//       const response = await postActivityStatusbyid(payload);
//       message.success("Status updated successfully");
//       form.resetFields();
//     } catch (error) {
//       console.error("Failed to update status:", error);
//       message.error("Failed to update status");
//     }
//   };

//   const handleUploadChange = ({ fileList }) => {
//     setFileList(fileList);
//   };

//   const handleSaveAttachments = async (values) => {
//     const formData = new FormData();
//     formData.append("ActivityMemberId", data.activityMembers[0]?.id);
//     formData.append("activityId", param.id);
//     // Append uploaded files
//     fileList.forEach((file) => {
//       if (file.originFileObj) {
//         formData.append("attachments", file.originFileObj);
//       }
//     });

//     // Append input field values
//     // formData.append("attachment1", values.attachment1 || "");
//     // formData.append("attachment2", values.attachment2 || "");
//     // formData.append("attachment3", values.attachment3 || "");

//     try {
//       const response = await postActivityAttachmentsbyid(formData);
//       message.success("Attachments uploaded successfully");
//       form.resetFields();
//       setFileList([]);
//     } catch (error) {
//       console.error("Failed to upload attachments:", error);
//       message.error("Failed to upload attachments");
//     }
//   };

//   return (
//     <div style={{ padding: 24 }}>
//       {/* Task icon + Task Name */}
//       <Row align="middle" style={{ marginBottom: 8 }}>
//         <Col>
//           <Space>
//             <Avatar
//               size="large"
//               style={{ backgroundColor: "#1890ff" }}
//               icon={<ProfileOutlined />}
//             />
//             <div>
//               <Title level={5} style={{ margin: 0 }}>
//                 {data?.activityName}
//               </Title>
//               <Text type="secondary"></Text>
//             </div>
//           </Space>
//         </Col>
//       </Row>

//       {/* Tabs */}
//       <Row style={{ marginBottom: 16 }}>
//         <Col span={24}>
//           <Tabs defaultActiveKey="1">
//             {/* General Tab */}
//             <TabPane tab="General" key="1">
//               <Row gutter={16}>
//                 {/* Left Section */}
//                 <Col xs={24} md={10} lg={12}>
//                   <Card title="Description" style={{ marginBottom: 16 }}>
//                     <p>{data?.description}</p>
//                   </Card>

//                   <Card
//                     title="Add Comment Here..."
//                     extra={
//                       <Button type="primary" onClick={handleAddComment}>
//                         Comment
//                       </Button>
//                     }
//                   >
//                     <Row gutter={8} style={{ marginBottom: 8 }}>
//                       <Col flex="auto">
//                         <Input
//                           value={newComment}
//                           onChange={(e) => setNewComment(e.target.value)}
//                           placeholder="Write your comment..."
//                         />
//                       </Col>
//                     </Row>
//                     <List
//                       dataSource={comments} // Changed from data?.activityComment to comments
//                       renderItem={(item) => (
//                         <List.Item
//                           actions={
//                             editingId === item.id
//                               ? [
//                                   <Button
//                                     type="link"
//                                     icon={<CheckOutlined />}
//                                     onClick={() => handleSaveEdit(item.id)}
//                                   />,
//                                   <Button
//                                     type="link"
//                                     icon={<CloseOutlined />}
//                                     onClick={handleCancelEdit}
//                                   />,
//                                 ]
//                               : [
//                                   // <Button
//                                   //   type="link"
//                                   //   icon={<EditOutlined />}
//                                   //   onClick={() =>
//                                   //     handleEditComment(item.id, item.text)
//                                   //   }
//                                   // />,
//                                   // <Button
//                                   //   type="link"
//                                   //   icon={<DeleteOutlined />}
//                                   //   danger
//                                   //   onClick={() => handleDeleteComment(item.id)}
//                                   // />,
//                                 ]
//                           }
//                         >
//                           <List.Item.Meta
//                             avatar={
//                               <Avatar
//                                 style={{ backgroundColor: "#001529" }}
//                                 icon={<UserOutlined />}
//                               />
//                             }
//                             title={
//                               editingId === item.id ? (
//                                 <Input
//                                   value={editingText}
//                                   onChange={(e) =>
//                                     setEditingText(e.target.value)
//                                   }
//                                   onPressEnter={() => handleSaveEdit(item.id)}
//                                 />
//                               ) : (
//                                 item.text
//                               )
//                             }
//                             description={item.time}
//                           />
//                         </List.Item>
//                       )}
//                     />
//                   </Card>
//                 </Col>

//                 {/* Right Section */}
//                 <Col xs={24} md={14} lg={12}>
//                   <Row gutter={16}>
//                     {/* Status Form */}
//                     <Col xs={24} lg={8}>
//                       <Card>
//                         <Form
//                           layout="vertical"
//                           onFinish={handleSaveStatus}
//                           form={form}
//                         >
//                           <Form.Item
//                             label="Status"
//                             name="activityStatusId"
//                             rules={[
//                               { required: true, message: "Status is required" },
//                             ]}
//                           >
//                             <Select defaultValue="" options={statusOptions} />
//                           </Form.Item>
//                           <Form.Item label="Assignee" name="activityMemberId">
//                             <Input
//                               defaultValue={data?.assignee || ""}
//                               placeholder="Enter assignee name"
//                               readOnly
//                             />
//                           </Form.Item>
//                           <Form.Item
//                             label="Estimated Hours"
//                             name="estimatedHour"
//                             rules={[
//                               {
//                                 required: true,
//                                 message: "Estimated Hours is required",
//                               },
//                             ]}
//                           >
//                             <Input
//                               type="number"
//                               defaultValue={data?.estimatedHour}
//                               readOnly
//                             />
//                           </Form.Item>
//                           <Form.Item label="Consumed Hours" name="consumedHour">
//                             <Input type="number" defaultValue={""} />
//                           </Form.Item>
//                           <Form.Item
//                             label="Remaining Hours"
//                             name="remainingHour"
//                           >
//                             <Input type="number" defaultValue={""} />
//                           </Form.Item>
//                           <Button type="primary" htmlType="submit" block>
//                             Submit
//                           </Button>
//                         </Form>
//                       </Card>
//                     </Col>

//                     {/* History */}
//                     {/* <Col xs={24} lg={16}>
//                       <Card title="History">
//                         <List
//                           dataSource={historyData}
//                           renderItem={(item) => (
//                             <List.Item>
//                               <Avatar size="small" icon={<UserOutlined />} />
//                               <div style={{ marginLeft: 8 }}>
//                                 <div>{item.date}</div>
//                                 <div>{item.by}</div>
//                                 <div>Status: {item.status}</div>
//                               </div>
//                             </List.Item>
//                           )}
//                         />
//                       </Card>
//                     </Col> */}
//                   </Row>
//                 </Col>
//               </Row>
//             </TabPane>

//             {/* Attachments Tab */}
//             <TabPane tab="Attachments" key="2">
//               <Card>
//                 <Form
//                   layout="vertical"
//                   onFinish={handleSaveAttachments}
//                   form={form}
//                 >
//                   <Row gutter={16} style={{ marginBottom: 16 }}>
//                     <Col flex="auto">
//                       <Form.Item
//                         label="Upload Attachment"
//                         name="attachments"
//                         rules={[
//                           {
//                             required: true,
//                             message: "Please upload at least one attachment",
//                           },
//                         ]}
//                       >
//                         <Upload
//                           beforeUpload={() => false}
//                           onChange={handleUploadChange}
//                           fileList={fileList}
//                           multiple
//                         >
//                           <Button icon={<UploadOutlined />}>Upload File</Button>
//                         </Upload>
//                       </Form.Item>
//                     </Col>
//                     <Col>
//                       <Button type="primary" htmlType="submit">
//                         Submit
//                       </Button>
//                     </Col>
//                   </Row>

//                   <Row gutter={[0, 16]}>
//                     <Col span={24}>
//                       {/* <Form.Item
//                         name="attachment1"
//                         rules={[
//                           {
//                             required: true,
//                             message: "Attachment 1 is required",
//                           },
//                         ]}
//                       >
//                         <Input placeholder="Attachment 1" />
//                       </Form.Item>
//                     </Col>
//                     <Col span={24}>
//                       <Form.Item name="attachment2">
//                         <Input placeholder="Attachment 2" />
//                       </Form.Item>
//                     </Col>
//                     <Col span={24}>
//                       <Form.Item name="attachment3">
//                         <Input placeholder="Attachment 3" />
//                       </Form.Item> */}
//                     </Col>
//                   </Row>
//                 </Form>
//               </Card>
//             </TabPane>
//           </Tabs>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default TaskDetailsPage;


import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Input,
  Button,
  Typography,
  Select,
  List,
  Avatar,
  Tabs,
  Form,
  Space,
  Upload,
  message,
} from "antd";
import {
  UserOutlined,
  ProfileOutlined,
  UploadOutlined,
  DeleteOutlined,
  EditOutlined,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { useParams } from "react-router-dom";
import {
  getActivityById,
  getstatus,
  postActivityStatusbyid,
  postActivityAttachmentsbyid,
} from "./Services/services";

const { TextArea } = Input;
const { Title, Text } = Typography;
const { TabPane } = Tabs;

const TaskDetailsPage = () => {
  const [form] = Form.useForm();

  const [comments, setComments] = useState([]);
  const [data, setData] = useState(null);
  const [statusOptions, setStatusOptions] = useState([]);
  const [fileList, setFileList] = useState([]); // State for uploaded files
  const param = useParams();

  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const handleAddComment = () => {
    if (newComment.trim()) {
      const newEntry = {
        id: Date.now(),
        text: newComment,
        time: new Date().toLocaleString(),
      };
      setComments([newEntry, ...comments]);
      setNewComment("");
    }
  };

  const handleDeleteComment = (id) => {
    setComments(comments.filter((comment) => comment.id !== id));
  };

  const handleEditComment = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const handleSaveEdit = (id) => {
    setComments(
      comments.map((comment) =>
        comment.id === id ? { ...comment, text: editingText } : comment
      )
    );
    setEditingId(null);
    setEditingText("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const historyData = [
    { date: "Created Date", by: "Created By", status: "Pending" },
    { date: "Action Date", by: "Action By", status: "In Dev" },
    { date: "Action Date", by: "Action By", status: "In QA" },
    { date: "Action Date", by: "Action By", status: "Done" },
    { date: "Action Date", by: "Action By", status: "Under Deployment" },
  ];

  // const handleSaveStatus = async (values) => {
  //   console.log("handleSaveStatus called with values:", values);
  //   const payload = {
  //     activityId: param.id,
  //     activityStatusId: values.activityStatusId,
  //     activityMemberId: data?.activityMembers?.[0]?.id, // Safely access id
  //     estimatedHour: values.estimatedHour,
  //     consumedHour: values.consumedHour || 0,
  //     remainingHour: values.remainingHour || 0,
  //   };
  //   console.log("Payload:", payload);

  //   if (!data?.activityMembers?.[0]?.id) {
  //     console.error("activityMemberId is undefined, check data:", data);
  //     message.error("Failed to update status: Missing member ID");
  //     return;
  //   }

  //   debugger;
  //   try {
  //     console.log("Calling postActivityStatusbyid...");
  //     const response = await postActivityStatusbyid(payload);
  //     console.log("postActivityStatusbyid response:", response);
  //     message.success("Status updated successfully");

  //     // Refresh data by calling getActivityById
  //     console.log("Calling getActivityById...");
  //     const refreshedTask = await getActivityById(param.id);
  //     if (refreshedTask) {
  //       console.log("getActivityById response:", refreshedTask);
  //       setData(refreshedTask?.data);
  //       form.setFieldsValue({
  //         activityMemberId:
  //           refreshedTask?.data?.activityMembers[0]?.employeeName,
  //         activityStatusId: refreshedTask?.data?.activityStatus?.id,
  //         estimatedHour: refreshedTask?.data?.estimatedHour,
  //       });
  //     } else {
  //       console.warn("getActivityById returned no data");
  //     }

  //     form.resetFields();
  //   } catch (error) {
  //     console.error("Failed to update status:", error);
  //     message.error("Failed to update status");
  //   }
  // };

  // useEffect(() => {
  //   const loadTask = async () => {
  //     const mappedTask = await getActivityById(param?.id);
  //     console.log(param?.id);

  //     if (mappedTask) {
  //       setData(mappedTask?.data);
  //       form.setFieldsValue({
  //         activityMemberId: mappedTask?.data?.activityMembers[0]?.employeeName,
  //         activityStatusId: mappedTask?.data?.activityStatus?.id,
  //         estimatedHour: mappedTask?.data?.estimatedHour,
  //         // consumedHour: 0,
  //       });
  //     }
  //     // debugger;
  //   };

  //   loadTask();
  // }, [form]);

  // ✅ Single reusable fetch function
  const fetchTaskData = async () => {
    try {
      console.log("Fetching task data for id:", param?.id);
      const res = await getActivityById(param?.id);
      if (res) {
        setData(res?.data);
        form.setFieldsValue({
          activityMemberId: res?.data?.activityMembers?.[0]?.employeeName,
          activityStatusId: res?.data?.activityStatus?.id,
          estimatedHour: res?.data?.estimatedHour,
        });
      }
    } catch (err) {
      console.error("Failed to fetch task data:", err);
      message.error("Failed to load task data");
    }
  };

  // ✅ Call on mount
  useEffect(() => {
    fetchTaskData();
  }, [form]);

  // ✅ Post + refresh
  const handleSaveStatus = async (values) => {
    console.log("handleSaveStatus called with values:", values);
    const payload = {
      activityId: param.id,
      activityStatusId: values.activityStatusId,
      activityMemberId: data?.activityMembers?.[0]?.id,
      estimatedHour: values.estimatedHour,
      consumedHour: values.consumedHour || 0,
      remainingHour: values.remainingHour || 0,
    };

    if (!payload.activityMemberId) {
      message.error("Failed to update status: Missing member ID");
      return;
    }

    try {
      await postActivityStatusbyid(payload);
      message.success("Status updated successfully");

      // ✅ Refresh the data after POST
      await fetchTaskData();

      form.resetFields();
    } catch (error) {
      console.error("Failed to update status:", error);
      message.error("Failed to update status");
    }
  };

  useEffect(() => {
    const loadStatuses = async () => {
      try {
        const response = await getstatus();
        const statuses = Array.isArray(response.data)
          ? response.data.map((s) => ({ label: s.statusName, value: s.id }))
          : [];

        setStatusOptions(statuses);
      } catch (error) {
        console.error("Failed to fetch statuses:", error);
        setStatusOptions([
          { label: "Pending", value: "Pending" },
          { label: "In Dev", value: "In Dev" },
          { label: "In QA", value: "In QA" },
          { label: "Done", value: "Done" },
        ]);
      }
    };

    loadStatuses();
  }, []);

  const handleUploadChange = ({ fileList }) => {
    setFileList(fileList);
  };

  const handleSaveAttachments = async (values) => {
    const formData = new FormData();
    formData.append("ActivityMemberId", data.activityMembers[0]?.id);
    formData.append("activityId", param.id);
    // Append uploaded files
    fileList.forEach((file) => {
      if (file.originFileObj) {
        formData.append("attachments", file.originFileObj);
      }
    });

    try {
      const response = await postActivityAttachmentsbyid(formData);
      message.success("Attachments uploaded successfully");
      form.resetFields();
      setFileList([]);
    } catch (error) {
      console.error("Failed to upload attachments:", error);
      message.error("Failed to upload attachments");
    }
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Task icon + Task Name */}
      <Row align="middle" style={{ marginBottom: 8 }}>
        <Col>
          <Space>
            <Avatar
              size="large"
              style={{ backgroundColor: "#1890ff" }}
              icon={<ProfileOutlined />}
            />
            <div>
              <Title level={5} style={{ margin: 0 }}>
                {data?.activityName}
              </Title>
              <Text type="secondary"></Text>
            </div>
          </Space>
        </Col>
      </Row>

      {/* Tabs */}
      <Row style={{ marginBottom: 16 }}>
        <Col span={24}>
          <Tabs defaultActiveKey="1">
            {/* General Tab */}
            <TabPane tab="General" key="1">
              <Row gutter={16}>
                {/* Left Section */}
                <Col xs={24} md={10} lg={12}>
                  <Card title="Description" style={{ marginBottom: 16 }}>
                    <p>{data?.description}</p>
                  </Card>

                  <Card
                    title="Add Comment Here..."
                    extra={
                      <Button type="primary" onClick={handleAddComment}>
                        Comment
                      </Button>
                    }
                  >
                    <Row gutter={8} style={{ marginBottom: 8 }}>
                      <Col flex="auto">
                        <Input
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Write your comment..."
                        />
                      </Col>
                    </Row>
                    <List
                      dataSource={comments}
                      renderItem={(item) => (
                        <List.Item
                          actions={
                            editingId === item.id
                              ? [
                                  <Button
                                    type="link"
                                    icon={<CheckOutlined />}
                                    onClick={() => handleSaveEdit(item.id)}
                                  />,
                                  <Button
                                    type="link"
                                    icon={<CloseOutlined />}
                                    onClick={handleCancelEdit}
                                  />,
                                ]
                              : [
                                  // <Button
                                  //   type="link"
                                  //   icon={<EditOutlined />}
                                  //   onClick={() =>
                                  //     handleEditComment(item.id, item.text)
                                  //   }
                                  // />,
                                  // <Button
                                  //   type="link"
                                  //   icon={<DeleteOutlined />}
                                  //   danger
                                  //   onClick={() => handleDeleteComment(item.id)}
                                  // />,
                                ]
                          }
                        >
                          <List.Item.Meta
                            avatar={
                              <Avatar
                                style={{ backgroundColor: "#001529" }}
                                icon={<UserOutlined />}
                              />
                            }
                            title={
                              editingId === item.id ? (
                                <Input
                                  value={editingText}
                                  onChange={(e) =>
                                    setEditingText(e.target.value)
                                  }
                                  onPressEnter={() => handleSaveEdit(item.id)}
                                />
                              ) : (
                                item.text
                              )
                            }
                            description={item.time}
                          />
                        </List.Item>
                      )}
                    />
                  </Card>
                </Col>

                {/* Right Section */}
                <Col xs={24} md={14} lg={12}>
                  <Row gutter={16}>
                    {/* Status Form */}
                    <Col xs={24} lg={8}>
                      <Card>
                        <Form
                          layout="vertical"
                          onFinish={handleSaveStatus}
                          form={form}
                        >
                          <Form.Item
                            label="Status"
                            name="activityStatusId"
                            rules={[
                              { required: true, message: "Status is required" },
                            ]}
                          >
                            <Select defaultValue="" options={statusOptions} />
                          </Form.Item>
                          <Form.Item label="Assignee" name="activityMemberId">
                            <Input
                              defaultValue={data?.assignee || ""}
                              placeholder="Enter assignee name"
                              readOnly
                            />
                          </Form.Item>
                          <Form.Item
                            label="Estimated Hours"
                            name="estimatedHour"
                            rules={[
                              {
                                required: true,
                                message: "Estimated Hours is required",
                              },
                            ]}
                          >
                            <Input
                              type="number"
                              defaultValue={data?.estimatedHour}
                              readOnly
                            />
                          </Form.Item>
                          <Form.Item label="Consumed Hours" name="consumedHour">
                            <Input type="number" defaultValue={""} />
                          </Form.Item>
                          <Form.Item
                            label="Remaining Hours"
                            name="remainingHour"
                          >
                            <Input type="number" defaultValue={""} />
                          </Form.Item>
                          <Button type="primary" htmlType="submit" block>
                            Submit
                          </Button>
                        </Form>
                      </Card>
                    </Col>

                    {/* History */}
                    <Col xs={24} lg={16}>
                      <Card title="History">
                        <List
                          dataSource={historyData}
                          renderItem={(item) => (
                            <List.Item>
                              <Avatar size="small" icon={<UserOutlined />} />
                              <div style={{ marginLeft: 8 }}>
                                <div>{item.date}</div>
                                <div>{item.by}</div>
                                <div>Status: {item.status}</div>
                              </div>
                            </List.Item>
                          )}
                        />
                      </Card>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </TabPane>

            {/* Attachments Tab */}
            <TabPane tab="Attachments" key="2">
              <Card>
                <Form
                  layout="vertical"
                  onFinish={handleSaveAttachments}
                  form={form}
                >
                  <Row gutter={16} style={{ marginBottom: 16 }}>
                    <Col flex="auto">
                      <Form.Item
                        label="Upload Attachment"
                        name="attachments"
                        rules={[
                          {
                            required: true,
                            message: "Please upload at least one attachment",
                          },
                        ]}
                      >
                        <Upload
                          beforeUpload={() => false}
                          onChange={handleUploadChange}
                          fileList={fileList}
                          multiple
                        >
                          <Button icon={<UploadOutlined />}>Upload File</Button>
                        </Upload>
                      </Form.Item>
                    </Col>
                    <Col>
                      <Button type="primary" htmlType="submit">
                        Submit
                      </Button>
                    </Col>
                  </Row>

                  <Row gutter={[0, 16]}>
                    <Col span={24}>
                      {/* <Form.Item
                        name="attachment1"
                        rules={[
                          {
                            required: true,
                            message: "Attachment 1 is required",
                          },
                        ]}
                      >
                        <Input placeholder="Attachment 1" />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item name="attachment2">
                        <Input placeholder="Attachment 2" />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item name="attachment3">
                        <Input placeholder="Attachment 3" />
                      </Form.Item> */}
                    </Col>
                  </Row>
                </Form>
              </Card>
            </TabPane>
          </Tabs>
        </Col>
      </Row>
    </div>
  );
};

export default TaskDetailsPage;