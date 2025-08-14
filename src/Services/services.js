import axiosInstance from "./axiosInstance";

// ✅ Create a new Kanban project
export const createKanbanProject = async (payload) => {
  const response = await axiosInstance.post(`/api/project`, payload);
  return response.data;
};

// ✅ Get all projects
export const CreateKanbanProject1 = async () => {
  const response = await axiosInstance.get(`/api/project`);
  return response;
};

// ✅ Get recent projects for a specific employee
export const getRecentprojects = async () => {
  const empId = sessionStorage.getItem("empId");
  const response = await axiosInstance.get(
    `/api/Project/get-recent-projects?empId=${empId}`
  );
  return response;
};

// ✅ Save recent project access (query params)
export const postRecentprojects = async ({ projId, empId }) => {
  const response = await axiosInstance.post(
    `/api/Project/save-recent-projects?projId=${projId}&empId=${empId}`
  );
  return response;
};

// ✅ Get activities for a specific project ID
export const getActivity = async ({ projectId }) => {
  const response = await axiosInstance.get(
    `/api/Activity/getbyProjectId?projectId=${projectId}`
  );
  return response;
};

// ✅ Alternative method to fetch project activity by projectId (optional usage)
export const Activitygetprojectbyid = async (projectId) => {
  const response = await axiosInstance.get(
    `/api/Activity/getbyProjectId?projectId=${projectId}`
  );
  return response;
};

// ✅ Post a new activity using multipart/form-data
export const postActivity = async (formData) => {
  const response = await axiosInstance.post(`/api/Activity`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// ✅ Fetch dropdown values for project priorities
export const priorityDropdown = async () => {
  const response = await axiosInstance.get(`/api/ProjectPriority`);
  return response;
};

// ✅ Fetch all employees (for dropdown or assignment)
export const employeeDropdown = async () => {
  const response = await axiosInstance.get(`/api/Employee`);
  return response;
};

export const postActivitybyId = async (id, formData) => {
  const response = await axiosInstance.post(
    `/api/Activity/UpdateActivity`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response;
};

export const getProjectbyId = async (projId) => {
  const response = await axiosInstance.get(`/api/Project/${projId}`);
  return response;
};

export const getActivityById = async (id) => {
  return await axiosInstance.get(`/api/Activity/${id}`);
};

export const postActivityStatusbyid = async (data) => {
  return await axiosInstance.post(`/api/Activity/UpdateActivityStatus`, data);
};

export const postActivityAttachmentsbyid = async (data) => {
  return await axiosInstance.post(`/api/Activity/AddActivityAttachments`, data);
};

export const getstatus = async () => {
  return await axiosInstance.get(`/api/ActivityStatus`);
};

export const postAddComment = async (payload) => {
  const formData = new FormData();

  formData.append("CommentId", payload.CommentId || 0);
  formData.append("CommentText", payload.CommentText);
  formData.append("ActivityId", payload.ActivityId);
  formData.append("CommentedById", payload.CommentedById);
  formData.append("CommentedOn", payload.CommentedOn);

  if (payload.File) {
    formData.append("File", payload.File);
  }

  if (payload.Attachment) {
    formData.append("Attachment", payload.Attachment);
  }

  return await axiosInstance.post("/api/Activity/AddComment", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
