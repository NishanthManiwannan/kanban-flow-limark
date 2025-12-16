// taskStore.ts

import { create } from 'zustand';
import { mockTasks } from '../data/tasks';
import type { Task } from '../types/task';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}
interface TaskActions {
    addTask: (newTask: Omit<Task, "_id" | "createdAt" | "status">) => void;
    updateStatus: (taskId: string, newStatus: Task["status"]) => void;
}

export const useTaskStore = create<TaskState & TaskActions>((set, get) => ({
  tasks: mockTasks,
  loading: false,
  error: null,
  addTask: (newTask) => {
    const taskWithId = {
        ...newTask,
        _id: `task_${Date.now()}`, // Simple ID generation
        createdAt: new Date().toISOString(),
    } as Task;

    set(state => ({
        tasks: [...state.tasks, taskWithId]
    }));
  },
  
  updateStatus: (taskId, newStatus) => {
    set(state => ({
        tasks: state.tasks.map(task =>
          task._id === taskId ? { ...task, status: newStatus } : task
        ),
    }));
  },
}));