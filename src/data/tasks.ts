import type { Task } from "../types/task";

export const mockTasks: Task[] = [
  {
    _id: "task_001",
    title: "Set up project repository",
    description:
      "Initialize the Git repository and configure branch protection rules.",
    status: "DONE",
    priority: "HIGH",
    dueDate: "2023-10-15T10:00:00Z",
    createdAt: "2023-10-01T09:00:00Z",
  },
  {
    _id: "task_002",
    title: "Design database schema",
    description: "Create ERD for users, tasks, and comments tables.",
    status: "DONE",
    priority: "HIGH",
    dueDate: "2023-10-18T14:00:00Z",
    createdAt: "2023-10-02T11:30:00Z",
  },
  {
    _id: "task_003",
    title: "Configure authentication",
    description: "Implement JWT based auth and integrate with frontend.",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: "2023-11-05T12:00:00Z",
    createdAt: "2023-10-05T08:15:00Z",
  },
  {
    _id: "task_004",
    title: "Create landing page",
    description:
      "Build the marketing landing page with hero section and features.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    dueDate: "2023-11-10T09:00:00Z",
    createdAt: "2023-10-06T10:00:00Z",
  },
  {
    _id: "task_005",
    title: "Research UI component libraries",
    description: "Evaluate Material UI vs Tailwind UI vs Chakra.",
    status: "DONE",
    priority: "LOW",
    createdAt: "2023-10-01T15:45:00Z",
  },
  {
    _id: "task_006",
    title: "Fix navigation bug on mobile",
    description: "Hamburger menu doesn't close when clicking outside on iOS.",
    status: "TODO",
    priority: "HIGH",
    dueDate: "2023-11-01T17:00:00Z",
    createdAt: "2023-10-25T13:20:00Z",
  },
  {
    _id: "task_007",
    title: "Write API documentation",
    description: "Document all endpoints using Swagger/OpenAPI.",
    status: "TODO",
    priority: "MEDIUM",
    dueDate: "2023-11-20T10:00:00Z",
    createdAt: "2023-10-26T09:00:00Z",
  },
  {
    _id: "task_008",
    title: "Optimize image assets",
    description: "Compress all PNGs and SVGs to improve load time.",
    status: "TODO",
    priority: "LOW",
    createdAt: "2023-10-27T14:50:00Z",
  },
  {
    _id: "task_009",
    title: "Implement dark mode",
    description: "Add toggle for light/dark theme using context provider.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    dueDate: "2023-11-15T11:00:00Z",
    createdAt: "2023-10-10T16:10:00Z",
  },
  {
    _id: "task_010",
    title: "Set up CI/CD pipeline",
    description:
      "Automate testing and deployment to staging via GitHub Actions.",
    status: "DONE",
    priority: "HIGH",
    dueDate: "2023-10-20T10:00:00Z",
    createdAt: "2023-10-03T09:30:00Z",
  }
];

const mockNetworkDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));
const generateId = () => `task_${Math.floor(Math.random() * 10000) + 200}`;

export const mockFetchTasks = async (): Promise<Task[]> => {
  await mockNetworkDelay();
  return mockTasks;
};

export const mockCreateTask = async (newTaskData: Omit<Task, "_id" | "createdAt" | "status">): Promise<Task> => {
  await mockNetworkDelay(300);
  const newTask: Task = {
    _id: generateId(),
    status: "TODO", 
    createdAt: new Date().toISOString(),
    ...newTaskData,
  };
  mockTasks.unshift(newTask);
  return newTask;
};

export const mockUpdateTaskStatus = async (taskId: string, status: Task["status"]): Promise<Task> => {
  await mockNetworkDelay(300);
  const index = mockTasks.findIndex(t => t._id === taskId);
  if (index === -1) throw new Error("Task not found");
  mockTasks[index].status = status;
  return mockTasks[index];
};
