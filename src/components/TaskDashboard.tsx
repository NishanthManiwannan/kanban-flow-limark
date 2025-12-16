import React, { useCallback } from "react";
import { useFetchTasks, useUpdateTaskStatus } from "../hooks/useTasks";
import { CreateTaskForm } from "./CreateTaskForm";
import type { Task } from "../types/task";
import { TaskColumn } from "./TaskColumn";

export const TaskDashboard: React.FC = () => {
  const { data: tasks, isLoading, error } = useFetchTasks();
  const updateTaskMutation = useUpdateTaskStatus();
  const handleTaskMovement = useCallback(
    (taskId: string, newStatus: Task["status"]) => {
      updateTaskMutation.mutate(
        { taskId, status: newStatus },
        {
          onSuccess: () => {
            console.log(`Task ${taskId} moved successfully.`);
          },
          onError: (error) => {
            console.error("Failed to move task:", error);
          },
        }
      );
    },
    [updateTaskMutation]
  );

  if (isLoading)
    return (
      <div className="p-8 text-center text-gray-500">Loading Tasks...</div>
    );
  if (error)
    return (
      <div className="p-8 text-center text-red-500">Error loading tasks.</div>
    );
  if (!tasks)
    return <div className="p-8 text-center text-gray-500">No tasks found</div>;

  const columnStatuses: Task["status"][] = ["TODO", "IN_PROGRESS", "DONE"];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <CreateTaskForm />
      <div className="flex gap-6">
        {columnStatuses.map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks}
            onMoveTask={handleTaskMovement}
          />
        ))}
      </div>
    </div>
  );
};
