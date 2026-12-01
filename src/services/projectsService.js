import api from "./api"

export const getProjects=(params={})=>{
    return api.get("/projects",{
        params:{
            page:1,
            per_page:15,
            sort:"newest",
            ...params,
        }
    })
}

export const createProject=(data)=>{
    return api.post("/projects",data)
}

export const getTeams=()=>{
    return api.get("/teams", { params: {
      page: 1,
      per_page: 15,
    }}
   
)
}
export const getProjectOverview = (projectId) => {
  return api.get(`/projects/${projectId}/overview`);
};

export const getProjectTeams = (projectId) => {
  return api.get(`/projects/${projectId}/teams`);
};

export const getProjectTasks = (projectId) => {
  return api.get(`/projects/${projectId}/tasks/kanban`);
};
export const updateTaskStatus = (taskId, status) => {
  return api.patch(`/tasks/${taskId}/status`, { status });
};
export const createTask = (data) => {
  return api.post("/tasks", data);
};
export const getProjectFiles = (projectId) => {
  return api.get(`/files?project_id=${projectId}&per_page=15`);
};
export const downloadFile = (fileId) => {
  return api.get(`/files/${fileId}/download`, {
    responseType: "blob",
  });
};