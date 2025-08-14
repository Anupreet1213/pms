// import React from "react";
// import { Form, Input, Button, Card, Typography, message } from "antd";
// import { useNavigate } from "react-router-dom";

// const { Title } = Typography;

// const LoginPage = () => {
//   const navigate = useNavigate();

//   const onFinish = (values) => {
//     const { empId } = values;
//     sessionStorage.setItem("empId", parseInt(empId, 10).toString());
//     message.success("Login successful!");
//     navigate("/landingPage1");
//   };

//   return (
//     <div
//       style={{
//         height: "100vh",
//         background: "#f0f2f5",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Card style={{ width: 400, textAlign: "center" }}>
//         {/* ✅ Logo Section */}
//         <img
//           src="/v2-logo.jpeg" // Make sure the file is in /public with this name
//           alt="V2 Logo"
//           style={{ width: 100, marginBottom: 16 }}
//         />

//         <Title level={3}>V2 Login</Title>

//         <Form layout="vertical" onFinish={onFinish}>
//           <Form.Item
//             label="Employee ID"
//             name="empId"
//             rules={[
//               { required: true, message: "Please enter your Employee ID" },
//             ]}
//           >
//             <Input placeholder="Enter Employee ID" />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block>
//               Log In
//             </Button>
//           </Form.Item>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// export default LoginPage;

import React from "react";
import { Form, Input, Button, Card, Typography, message } from "antd";
import { useNavigate } from "react-router-dom";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const LoginPage = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const { empId } = values;

    if (empId) {
      sessionStorage.setItem("empId", parseInt(empId, 10).toString());
      message.success("Login successful!");
      navigate("/landingPage1");
    } else {
      message.error("Please enter your Employee ID");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #f0f2f5 0%, #e6f7ff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: 400,
          borderRadius: 12,
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <img
            src="/v2-logo.jpeg"
            alt="V2 Logo"
            style={{
              width: 100,
              marginBottom: 12,
              borderRadius: "50%",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          />
          <Title level={3} style={{ marginBottom: 0 }}>
            V2 Login
          </Title>
          <Text type="secondary">Welcome back! Please log in</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish}>
          {/* Employee ID */}
          <Form.Item
            label="Employee ID"
            name="empId"
            rules={[
              { required: true, message: "Please enter your Employee ID" },
            ]}
          >
            <Input
              prefix={<UserOutlined style={{ color: "#1890ff" }} />}
              placeholder="Enter Employee ID"
            />
          </Form.Item>

          {/* Password (Optional) */}
          <Form.Item label="Password" name="password">
            <Input.Password
              prefix={<LockOutlined style={{ color: "#1890ff" }} />}
              placeholder="Enter Password (optional)"
            />
          </Form.Item>

          {/* Login Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{ borderRadius: 8 }}
            >
              Log In
            </Button>
          </Form.Item>
        </Form>

        {/* Footer */}
        <div style={{ textAlign: "center" }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            © {new Date().getFullYear()} V2 Technologies. All rights reserved.
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;



