import React from "react";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

type TaskItemProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onEdit }) => {
  return (
    <div className="flex justify-between items-center bg-white p-3 rounded-md shadow">
      <input
        type="text"
        value={task.text}
        onChange={(e) => onEdit(task.id, e.target.value)}
        className={`flex-1 bg-transparent outline-none ${
          task.completed ? "line-through text-gray-400" : "text-gray-800"
        }`}
      />
      <div className="flex gap-2 ml-2">
        <button
          onClick={() => onToggle(task.id)}
          className={`px-2 py-1 rounded-md text-xs ${
            task.completed ? "bg-yellow-400" : "bg-green-400"
          }`}
        >
          {task.completed ? "Undo" : "Done"}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-2 py-1 bg-red-400 text-xs rounded-md"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
