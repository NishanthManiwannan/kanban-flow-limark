import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateTask } from "../hooks/useTasks";

const createTaskFormSchema = z.object({
  title: z.string().nonempty("Title cannot be empty"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  description: z.string().optional(),
});

type CreateTaskFormInputs = z.infer<typeof createTaskFormSchema>;

export const CreateTaskForm: React.FC = () => {
  const createTaskMutation = useCreateTask();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTaskFormInputs>({
    resolver: zodResolver(createTaskFormSchema),
    defaultValues: {
      priority: "MEDIUM",
    },
  });

  const onSubmit = (data: CreateTaskFormInputs) => {
    createTaskMutation.mutate(data, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-lg shadow-md mb-8"
    >
      <h3 className="text-lg font-bold mb-4">Add New Task</h3>

      <div className="flex gap-4 items-start">
        <div className="flex-1">
          <input
            {...register("title")}
            type="text"
            placeholder="What needs to be done?"
            className={`w-full p-2 border rounded ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        <div className="flex-1">
          <input
            {...register("description")}
            type="text"
            placeholder="Description"
            className={`w-full p-2 border rounded ${
              errors.description ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
          )}
        </div>

        <div className="w-32">
          <select
            {...register("priority")}
            className="w-full p-3 border border-gray-300 rounded"
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || createTaskMutation.isPending}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors"
        >
          {createTaskMutation.isPending ? "Adding..." : "Add Task"}
        </button>
      </div>

      {createTaskMutation.isError && (
        <p className="text-red-500 text-sm mt-2">
          Error: {createTaskMutation.error.message ?? "Failed to create task"}
        </p>
      )}
    </form>
  );
};
