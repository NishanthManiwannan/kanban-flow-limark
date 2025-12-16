import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Task, UpdateTaskData } from "../types/task";
import { mockCreateTask, mockFetchTasks, mockUpdateTaskStatus } from "../data/tasks";

export const useFetchTasks = () => {
  return useQuery<Task[], Error>({
    queryKey: ["tasks"],
    queryFn: mockFetchTasks,
    staleTime: 5 * 60 * 1000, 
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newTaskData: {
      title: string;
      priority: Task["priority"];
      description?: string;
      dueDate?: string;
    }) => mockCreateTask(newTaskData),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] }); 
    },
  });
};

export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, status }: UpdateTaskData) => {
      return mockUpdateTaskStatus(taskId, status); 
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};