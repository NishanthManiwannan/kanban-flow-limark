export interface UpdateTaskData {
  taskId: string;
  status: Task["status"];
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  status: "success" | "error";
  data: T;
}
