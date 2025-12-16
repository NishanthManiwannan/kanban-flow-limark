import React from "react";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onMoveTask: (
    taskId: string,
    newStatus: Task["status"],
  ) => void;
}

const TaskCardComponent: React.FC<TaskCardProps> = ({ task, onMoveTask }) => {
  const handleMove = () => {
    const nextStatus = task.status === "TODO" ? "IN_PROGRESS" : "DONE";
    onMoveTask(task._id, nextStatus);
  };

  return (
    <div className="task-card bg-white p-3 shadow rounded mb-3">
      <h4 className="font-bold text-sm">{task.title}</h4>
      <p
        className={`text-xs font-semibold ${
          task.priority === "HIGH" ? "text-red-500" : "text-gray-500"
        }`}
      >
        Priority: {task.priority}
      </p>
      <button
        onClick={handleMove}
        hidden={task.status === "DONE"}
        className="text-xs mt-2 bg-blue-500 text-white p-1 rounded hover:bg-blue-600"
      >
        Move
      </button>
    </div>
  );
};

export const TaskCard = React.memo(TaskCardComponent);
