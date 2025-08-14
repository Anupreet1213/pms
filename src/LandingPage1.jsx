// import React, { useEffect, useState } from "react";
// import {
//   Typography,
//   Row,
//   Col,
//   Card,
//   Button,
//   Avatar,
//   Spin,
//   Divider,
//   message,
// } from "antd";
// import { PlusOutlined, FolderOpenOutlined } from "@ant-design/icons";
// import { useNavigate } from "react-router-dom";
// import {
//   CreateKanbanProject1,
//   getRecentprojects,
//   postRecentprojects,
// } from "./Services/services";

// const { Title, Text } = Typography;

// const LandingPage1 = ({ userEmail }) => {
//   const [projects, setProjects] = useState([]);
//   const [recentProjects, setRecentProjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const navigate = useNavigate();

//   const fetchProjects = async () => {
//     try {
//       setLoading(true);
//       const [allProjectsRes, recentProjectsRes] = await Promise.all([
//         CreateKanbanProject1(),
//         getRecentprojects(),
//       ]);

//       if (allProjectsRes?.data) setProjects(allProjectsRes.data);
//       if (recentProjectsRes?.data) setRecentProjects(recentProjectsRes.data);
//     } catch (err) {
//       console.error("Failed to fetch projects", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   // const handleProjectClick = async (projId) => {
//   //   const empId = parseInt(sessionStorage.getItem("empId"), 10);

//   //   if (!empId || isNaN(empId)) {
//   //     message.error("Employee ID not found in session.");
//   //     return;
//   //   }

//   //   try {
//   //     await postRecentprojects({ empId, projId });
//   //     await fetchProjects(); // Optionally refresh recent projects
//   //     navigate("/landingPage"); // 👈 Navigate after click
//   //   } catch (error) {
//   //     console.error("Failed to update recent projects", error);
//   //     message.error("Could not update recent projects.");
//   //   }
//   // };



//   const handleProjectClick = async (projId) => {
//     const empId = parseInt(sessionStorage.getItem("empId"), 10);

//     if (!empId || isNaN(empId)) {
//       message.error("Employee ID not found in session.");
//       return;
//     }

//     try {
//       // 🔸 Store projId for global access
//       sessionStorage.setItem("projId", projId);

//       await postRecentprojects({ empId, projId });
//       await fetchProjects();
//       navigate("/landingPage");
//     } catch (error) {
//       console.error("Failed to update recent projects", error);
//       message.error("Could not update recent projects.");
//     }
//   };
  
//   const renderProjectCards = (data) => (
//     <Row gutter={[16, 16]}>
//       {data.map((project) => (
//         <Col xs={24} sm={12} md={8} lg={6} key={project.id}>
//           <Card
//             hoverable
//             onClick={() => handleProjectClick(project.id)}
//             style={{ borderRadius: 8 }}
//           >
//             <Row align="middle" gutter={8}>
//               <Col>
//                 {project.projectIcon ? (
//                   <Avatar
//                     shape="square"
//                     size={48}
//                     src={project.projectIcon}
//                     style={{ backgroundColor: "#f0f0f0" }}
//                   />
//                 ) : (
//                   <Avatar
//                     shape="square"
//                     size={48}
//                     style={{ backgroundColor: "#7265e6" }}
//                     icon={<FolderOpenOutlined />}
//                   />
//                 )}
//               </Col>
//               <Col>
//                 <Text strong>{project.projectTitle}</Text>
//                 <br />
//                 <Text type="secondary">
//                   {project.projectPriority?.projectLevel || "No Priority"}
//                 </Text>
//               </Col>
//             </Row>
//           </Card>
//         </Col>
//       ))}
//     </Row>
//   );

//   return (
//     <div style={{ padding: "40px" }}>
//       <Title level={2}>Welcome Back 👋</Title>
//       <Text type="secondary">Email: {userEmail}</Text>

//       <div style={{ marginTop: 40, marginBottom: 24 }}>
//         <Row justify="space-between" align="middle">
//           <Col>
//             <Title level={4}>Recent Projects</Title>
//           </Col>
//           <Col>
//             <Button
//               type="primary"
//               icon={<PlusOutlined />}
//               size="middle"
//               onClick={() => navigate("/create-project")}
//             >
//               Create New Project
//             </Button>
//           </Col>
//         </Row>
//       </div>

//       {loading ? (
//         <Spin size="large" />
//       ) : (
//         <>
//           {recentProjects.length === 0 ? (
//             <Text>No recent projects found</Text>
//           ) : (
//             renderProjectCards(recentProjects)
//           )}

//           <Divider style={{ marginTop: 48 }} />

//           <Title level={4} style={{ marginBottom: 24 }}>
//             All Projects
//           </Title>

//           {projects.length === 0 ? (
//             <Text>No projects found</Text>
//           ) : (
//             renderProjectCards(projects)
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default LandingPage1;




import React, { useEffect, useState } from "react";
import {
  Typography,
  Row,
  Col,
  Card,
  Button,
  Avatar,
  Spin,
  Divider,
  message,
} from "antd";
import { PlusOutlined, FolderOpenOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import {
  CreateKanbanProject1,
  getRecentprojects,
  postRecentprojects,
} from "./Services/services";

import CreateKanbanProjectModal from "./ProjectForm"; // ✅ Modal component import

const { Title, Text } = Typography;

const LandingPage1 = ({ userEmail }) => {
  const [projects, setProjects] = useState([]);
  const [recentProjects, setRecentProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false); // ✅ Modal visibility state

  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const [allProjectsRes, recentProjectsRes] = await Promise.all([
        CreateKanbanProject1(),
        getRecentprojects(),
      ]);

      if (allProjectsRes?.data) setProjects(allProjectsRes.data);
      if (recentProjectsRes?.data) setRecentProjects(recentProjectsRes.data);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleProjectClick = async (projId) => {
    const empId = parseInt(sessionStorage.getItem("empId"), 10);

    if (!empId || isNaN(empId)) {
      message.error("Employee ID not found in session.");
      return;
    }

    try {
      sessionStorage.setItem("projId", projId);
      await postRecentprojects({ empId, projId });
      await fetchProjects();
      navigate("/landingPage");
    } catch (error) {
      console.error("Failed to update recent projects", error);
      message.error("Could not update recent projects.");
    }
  };

  const renderProjectCards = (data) => (
    <Row gutter={[16, 16]}>
      {data?.map((project) => (
        <Col xs={24} sm={12} md={8} lg={6} key={project.id}>
          <Card
            hoverable
            onClick={() => handleProjectClick(project.id)}
            style={{ borderRadius: 8 }}
          >
            <Row align="middle" gutter={8}>
              <Col>
                {project.projectIcon ? (
                  <Avatar
                    shape="square"
                    size={48}
                    src={project.projectIcon}
                    style={{ backgroundColor: "#f0f0f0" }}
                  />
                ) : (
                  <Avatar
                    shape="square"
                    size={48}
                    style={{ backgroundColor: "#7265e6" }}
                    icon={<FolderOpenOutlined />}
                  />
                )}
              </Col>
              <Col>
                <Text strong>{project.projectTitle}</Text>
                <br />
                <Text type="secondary">
                  {project.projectPriority?.projectLevel || "No Priority"}
                </Text>
              </Col>
            </Row>
          </Card>
        </Col>
      ))}
    </Row>
  );

  return (
    <div style={{ padding: "40px" }}>
      <Title level={2}>Welcome Back 👋</Title>
      <Text type="secondary">Email: {userEmail}</Text>

      <div style={{ marginTop: 40, marginBottom: 24 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={4}>Recent Projects</Title>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="middle"
              onClick={() => setShowModal(true)} // ✅ open modal
            >
              Create New Project
            </Button>
          </Col>
        </Row>
      </div>

      {loading ? (
        <Spin size="large" />
      ) : (
        <>
          {recentProjects.length === 0 ? (
            <Text>No recent projects found</Text>
          ) : (
            renderProjectCards(recentProjects)
          )}

          <Divider style={{ marginTop: 48 }} />

          <Title level={4} style={{ marginBottom: 24 }}>
            All Projects
          </Title>

          {/* {projects.length === 0 ? (
            <Text>No projects found</Text>
          ) : (
            renderProjectCards(projects)
          )} */}
        </>
      )}

      {/* ✅ Create Project Modal */}
      <CreateKanbanProjectModal
        open={showModal}
        onClose={() => {
          setShowModal(false);
          fetchProjects(); // ✅ optionally refresh data after modal closes
        }}
      />
    </div>
  );
};

export default LandingPage1;
