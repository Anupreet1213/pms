// import React, { useState } from "react";
// import {
//   Card,
//   Col,
//   Row,
//   Typography,
//   Button,
//   Space,
//   Tag,
//   Avatar,
//   Input,
//   message,
// } from "antd";
// import {
//   PlusOutlined,
//   CheckOutlined,
//   UserOutlined,
//   EditOutlined,
// } from "@ant-design/icons";

// import {
//   DndContext,
//   closestCenter,
//   PointerSensor,
//   useSensor,
//   useSensors,
// } from "@dnd-kit/core";

// import {
//   arrayMove,
//   SortableContext,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";

// import { CSS } from "@dnd-kit/utilities";
// import TaskDetailsModal from "./TaskDetailsModal";

// const { Title, Text } = Typography;

// // Initial Columns
// const initialColumns = {
//   idea: { title: "IDEA", items: [] },
//   todo: { title: "TO DO", items: [] },
//   inprogress: { title: "IN PROGRESS", items: [] },
//   inreview: { title: "IN REVIEW", items: [] },
//   done: {
//     title: "DONE",
//     items: [
//       {
//         id: "task-1",
//         title: "bug fix in landing page",
//         ticket: "KAN-1",
//         status: "done",
//         description: "",
//       },
//     ],
//   },
// };

// // Task Card Component
// const TaskCard = ({ item, index, id, onClick }) => {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({ id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity: isDragging ? 0.5 : 1,
//     marginBottom: 8,
//     borderRadius: 6,
//     background: "#fff",
//     cursor: "pointer",
//   };

//   // Prevent drag listeners from interfering with click
//   // const handleCardClick = (e) => {
//   //   e.stopPropagation();
//   //   if (onClick) onClick(item);
//   // };

//   return (
//     <Card
//       size="small"
//       ref={setNodeRef}
//       {...attributes}
//       {...listeners}
//       style={style}
//       bodyStyle={{ padding: 10 }}
//       // onClick={handleCardClick} // Use a wrapper to ensure click works
//     >
//       <Text
//         onClick={() => {
//           alert("show me");
//         }}
//       >
//         {item.title}
//       </Text>
//       <div style={{ marginTop: 8 }}>
//         <Tag color="green">{item.ticket}</Tag>
//         <Space style={{ float: "right" }}>
//           <CheckOutlined style={{ color: "green" }} />
//           <Avatar
//             size={20}
//             icon={<UserOutlined />}
//             onClick={() => {
//               alert("pulkkit why avatar clicked");
//             }}
//           />
//           {/* <div onClick={alert("why you clicked me")}>click me</div> */}
//           <span
//             onClick={() => {
//               alert("clicked me if u can");

//               //   debugger;
//               if (onClick) {
//                 onClick(item);
//               }
//             }}
//           >
//             click me
//             {/* <EditOutlined
//               style={{ color: "#1890ff", cursor: "pointer" }}
//               // onClick={() => {
//               //   e.stopPropagation();
//               //   debugger;
//               //   if (onClick) {
//               //     debugger;
//               //     onClick(item);
//               //   }
//               // }}
//             /> */}
//           </span>
//         </Space>
//       </div>
//     </Card>
//   );
// };

// const TaskTracker = () => {
//   const [columns, setColumns] = useState(initialColumns);
//   const [activeTask, setActiveTask] = useState(null);
//   const [selectedTask, setSelectedTask] = useState(null);
//   const [isModalVisible, setIsModalVisible] = useState(false);
//   const [description, setDescription] = useState("");
//   const [comment, setComment] = useState("");
//   const [newTaskTitle, setNewTaskTitle] = useState("");

//   const sensors = useSensors(useSensor(PointerSensor));

//   const findColumnByTaskId = (taskId) => {
//     return Object.keys(columns).find((colKey) =>
//       columns[colKey].items.some((task) => task.id === taskId)
//     );
//   };

//   const handleDragStart = (event) => {
//     setActiveTask(event.active.id);
//   };

//   const handleDragEnd = (event) => {
//     const { active, over } = event;
//     if (!over) return;

//     const activeCol = findColumnByTaskId(active.id);
//     const overCol = over.id;

//     if (!activeCol || !columns[overCol]) return;

//     if (activeCol === overCol) {
//       const oldIndex = columns[activeCol].items.findIndex(
//         (task) => task.id === active.id
//       );
//       const newIndex = columns[overCol].items.findIndex(
//         (task) => task.id === over.id
//       );
//       const reorderedItems = arrayMove(
//         columns[activeCol].items,
//         oldIndex,
//         newIndex
//       );
//       setColumns({
//         ...columns,
//         [activeCol]: { ...columns[activeCol], items: reorderedItems },
//       });
//     } else {
//       const activeTaskData = columns[activeCol].items.find(
//         (task) => task.id === active.id
//       );
//       const newActiveTasks = columns[activeCol].items.filter(
//         (task) => task.id !== active.id
//       );
//       const newOverTasks = [...columns[overCol].items, activeTaskData];

//       setColumns({
//         ...columns,
//         [activeCol]: { ...columns[activeCol], items: newActiveTasks },
//         [overCol]: { ...columns[overCol], items: newOverTasks },
//       });
//     }

//     setActiveTask(null);
//   };

//   // const handleTaskClick = (task) => {
//   //   console.log("Task clicked:", task); // Debug log
//   //   setSelectedTask(task);
//   //   setDescription(task.description || "");
//   //   setComment("");
//   //   setIsModalVisible(true);
//   // };
//   const handleTaskClick = (task) => {
//     // debugger;
//     console.log("Task clicked:", task); // debug
//     setSelectedTask(task); // ✅ set task first
//     setDescription(task.description || "");
//     setComment("");
//     setIsModalVisible(true); // ✅ then open modal
//   };

//   const handleCreateTask = () => {
//     if (!newTaskTitle.trim()) {
//       message.error("Task title cannot be empty!");
//       return;
//     }

//     const newTask = {
//       id: `task-${Date.now()}`,
//       title: newTaskTitle,
//       ticket: `KAN-${Math.floor(Math.random() * 1000)}`,
//       status: "idea",
//       description: "",
//     };

//     setColumns({
//       ...columns,
//       idea: {
//         ...columns.idea,
//         items: [...columns.idea.items, newTask],
//       },
//     });
//     setNewTaskTitle("");
//     message.success("Task created successfully!");
//   };

//   return (
//     <div style={{ padding: 24 }}>
//       <DndContext
//         sensors={sensors}
//         collisionDetection={closestCenter}
//         onDragStart={handleDragStart}
//         onDragEnd={handleDragEnd}
//       >
//         <Row gutter={16} wrap>
//           {Object.entries(columns).map(([key, col]) => (
//             <Col
//               xs={24}
//               sm={12}
//               md={12}
//               lg={4}
//               xl={4}
//               key={key}
//               style={{ minWidth: 200 }}
//             >
//               <Card
//                 title={
//                   <Title level={5} style={{ margin: 0 }}>
//                     {col.title}{" "}
//                     {key === "done" && col.items.length > 0 && (
//                       <Tag color="green">{col.items.length}</Tag>
//                     )}
//                   </Title>
//                 }
//                 bordered={false}
//                 style={{ background: "#f5f5f5", minHeight: 300 }}
//                 bodyStyle={{ padding: 8 }}
//               >
//                 {key === "idea" && (
//                   <>
//                     <Input
//                       value={newTaskTitle}
//                       onChange={(e) => setNewTaskTitle(e.target.value)}
//                       placeholder="Enter task title..."
//                       style={{ marginBottom: 8 }}
//                     />
//                     <Button
//                       type="primary"
//                       icon={<PlusOutlined />}
//                       block
//                       onClick={handleCreateTask}
//                       style={{
//                         borderRadius: 6,
//                         height: 40,
//                         marginBottom: 8,
//                       }}
//                     >
//                       Create
//                     </Button>
//                   </>
//                 )}

//                 <SortableContext
//                   id={key}
//                   items={col.items.map((item) => item.id)}
//                   strategy={verticalListSortingStrategy}
//                 >
//                   {col.items.length === 0 && key !== "idea" ? (
//                     <div
//                       style={{
//                         padding: 8,
//                         textAlign: "center",
//                         color: "#bbb",
//                       }}
//                     >
//                       <Text type="secondary">No tasks</Text>
//                     </div>
//                   ) : (
//                     col.items.map((item, idx) => (
//                       <TaskCard
//                         key={item.id}
//                         item={item}
//                         id={item.id}
//                         index={idx}
//                         onClick={handleTaskClick}
//                       />
//                     ))
//                   )}
//                 </SortableContext>
//               </Card>
//             </Col>
//           ))}
//         </Row>
//       </DndContext>

//       <TaskDetailsModal
//         open={isModalVisible}
//         onClose={() => {
//           console.log("Modal closed"); // Debug log
//           setIsModalVisible(false);

//           setSelectedTask(null);
//         }}
//         task={selectedTask}
//         onStatusChange={(newStatus) => {
//           const oldCol = findColumnByTaskId(selectedTask.id);
//           if (oldCol) {
//             const taskToMove = { ...selectedTask, status: newStatus };
//             const updatedOld = columns[oldCol].items.filter(
//               (t) => t.id !== selectedTask.id
//             );
//             const updatedNew = [...columns[newStatus].items, taskToMove];
//             setColumns({
//               ...columns,
//               [oldCol]: { ...columns[oldCol], items: updatedOld },
//               [newStatus]: { ...columns[newStatus], items: updatedNew },
//             });
//             setSelectedTask(taskToMove);
//             setIsModalVisible(false);
//           }
//         }}
//         description={description}
//         setDescription={setDescription}
//         comment={comment}
//         setComment={setComment}
//       />
//     </div>
//   );
// };

// export default TaskTracker;



import React, { useState } from "react";
import { Card, Col, Row, Typography, Space, Tag, Avatar } from "antd";
import { CheckOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

const { Title, Text } = Typography;

// Initial Columns
const initialColumns = {
  idea: { title: "IDEA", items: [] },
  todo: { title: "TO DO", items: [] },
  inprogress: { title: "IN PROGRESS", items: [] },
  inreview: { title: "IN REVIEW", items: [] },
  done: {
    title: "DONE",
    items: [
      {
        id: "task-1",
        title: "Bug fix in landing page",
        ticket: "KAN-1",
        status: "done",
        description: "",
      },
    ],
  },
};

// Task Card Component
const TaskCard = ({ item, index, id }) => {
  const navigate = useNavigate();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    marginBottom: 8,
    borderRadius: 6,
    background: "#fff",
    cursor: "grab",
  };

  const goToTaskPage = () => {
    navigate(`/task/${item.id}`); // Navigates to route instead of opening new tab
  };

  return (
    <Card
      size="small"
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      bodyStyle={{ padding: 10 }}
    >
      {/* Task title clickable */}
      <Text strong style={{ cursor: "pointer" }} onClick={goToTaskPage}>
        {item.title}
      </Text>

      <div style={{ marginTop: 8 }}>
        {/* Ticket clickable */}
        <Tag color="green" style={{ cursor: "pointer" }} onClick={goToTaskPage}>
          {item.ticket}
        </Tag>

        <Space style={{ float: "right" }}>
          <CheckOutlined style={{ color: "green" }} />
          <Avatar size={20} icon={<UserOutlined />} />
        </Space>
      </div>
    </Card>
  );
};

const TaskTracker = () => {
  const [columns, setColumns] = useState(initialColumns);
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor));

  const findColumnByTaskId = (taskId) => {
    return Object.keys(columns).find((colKey) =>
      columns[colKey].items.some((task) => task.id === taskId)
    );
  };

  const handleDragStart = (event) => {
    setActiveTask(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeCol = findColumnByTaskId(active.id);
    const overCol = over.id;

    if (!activeCol || !columns[overCol]) return;

    if (activeCol === overCol) {
      const oldIndex = columns[activeCol].items.findIndex(
        (task) => task.id === active.id
      );
      const newIndex = columns[overCol].items.findIndex(
        (task) => task.id === over.id
      );
      const reorderedItems = arrayMove(
        columns[activeCol].items,
        oldIndex,
        newIndex
      );
      setColumns({
        ...columns,
        [activeCol]: { ...columns[activeCol], items: reorderedItems },
      });
    } else {
      const activeTaskData = columns[activeCol].items.find(
        (task) => task.id === active.id
      );
      const newActiveTasks = columns[activeCol].items.filter(
        (task) => task.id !== active.id
      );
      const newOverTasks = [...columns[overCol].items, activeTaskData];

      setColumns({
        ...columns,
        [activeCol]: { ...columns[activeCol], items: newActiveTasks },
        [overCol]: { ...columns[overCol], items: newOverTasks },
      });
    }

    setActiveTask(null);
  };

  return (
    <div style={{ padding: 24 }}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <Row gutter={16} wrap>
          {Object.entries(columns).map(([key, col]) => (
            <Col
              xs={24}
              sm={12}
              md={12}
              lg={4}
              xl={4}
              key={key}
              style={{ minWidth: 200 }}
            >
              <Card
                title={
                  <Title level={5} style={{ margin: 0 }}>
                    {col.title}{" "}
                    {col.items.length > 0 && (
                      <Tag color="blue">{col.items.length}</Tag>
                    )}
                  </Title>
                }
                bordered={false}
                style={{ background: "#f5f5f5", minHeight: 300 }}
                bodyStyle={{ padding: 8 }}
              >
                <SortableContext
                  id={key}
                  items={col.items.map((item) => item.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {col.items.length === 0 ? (
                    <div
                      style={{
                        padding: 8,
                        textAlign: "center",
                        color: "#bbb",
                      }}
                    >
                      <Text type="secondary">No tasks</Text>
                    </div>
                  ) : (
                    col.items.map((item, idx) => (
                      <TaskCard
                        key={item.id}
                        item={item}
                        id={item.id}
                        index={idx}
                      />
                    ))
                  )}
                </SortableContext>
              </Card>
            </Col>
          ))}
        </Row>
      </DndContext>
    </div>
  );
};

export default TaskTracker;
