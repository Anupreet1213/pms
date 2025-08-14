// src/routes.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import CreateKanbanProjectForm from "./ProjectForm";
import CalendarView from "./CalenderView";
import LandingPage1 from "./LandingPage1";
import TaskListView from "./TaskListView";
import LoginPage from "./LoginPage";
import TaskDetailsModal1 from "./TaskDetailsModalemp";
import TaskDetailsPage from "./TaskDetailsPage";


const AppRoutes = () => (
  <Routes>
    <Route path="/landingPage" element={<LandingPage />} />
    <Route path="/create-project" element={<CreateKanbanProjectForm />} />
    <Route path="/calendar" element={<CalendarView />} />
    <Route path="/" element={<LoginPage />} />
    <Route path="/listview" element={<TaskListView />} />
    <Route path="/landingPage1" element={<LandingPage1 />} />
    <Route path="/empmodal" element={<TaskDetailsModal1 />} />
    <Route path="/TaskdetailsPage" element={<TaskDetailsPage />} />
    <Route path="/task/:id" element={<TaskDetailsPage />} />
  </Routes>
);

export default AppRoutes;
