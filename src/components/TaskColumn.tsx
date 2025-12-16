import React from "react";
import type { Task } from "../types/task";
import { TaskCard } from "./TaskCard";

interface TaskColumnProps {
  status: Task["status"];
  tasks: Task[] | [];
  onMoveTask: (
    taskId: string,
    newStatus: Task["status"],
  ) => void;
}

export const TaskColumn: React.FC<TaskColumnProps> = ({
  status,
  tasks,
  onMoveTask,
}) => {
  const columnTasks = tasks.filter((t) => t.status === status);

  return (
    <div className="column w-1/3 p-4 bg-gray-100 rounded-lg">
      <h3 className="text-lg font-bold mb-4 capitalize">
        {status.replace("_", " ")} ({columnTasks.length})
      </h3>

      {columnTasks.map((task) => (
        <TaskCard key={task._id} task={task} onMoveTask={onMoveTask} />
      ))}
    </div>
  );
};
