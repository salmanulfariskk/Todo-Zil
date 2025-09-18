import React, { useState } from "react";
import TaskInput from "./components/TaskInput";
import FilterBar from "./components/FilterBar";
import TaskItem from "./components/TaskItem"

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskText, setTaskText] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [error, setError] = useState("");

  const validate = (value: string) => {
    if (!value.trim()) return "Task cannot be empty";
    if (value.trim().length < 3) return "Task must be at least 3 characters";
    return "";
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate(taskText);
    if (validationError) {
      setError(validationError);
      return;
    }
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text: taskText.trim(), completed: false },
    ]);
    setTaskText("");
    setError("");
  };

  const handleDelete = (id: number) =>
    setTasks((prev) => prev.filter((task) => task.id !== id));

  const handleToggleComplete = (id: number) =>
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

  const handleEdit = (id: number, newText: string) =>
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remainingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <h1 className="text-2xl font-semibold text-center mb-6">Todo App</h1>

      <TaskInput
        value={taskText}
        onChange={(val) => {
          setTaskText(val);
          setError(validate(val));
        }}
        onSubmit={handleAddTask}
        error={error}
      />

      {error && (
        <p className="text-red-500 text-center mt-1 text-sm">{error}</p>
      )}

      <FilterBar filter={filter} setFilter={setFilter} />

      <div className="max-w-md mx-auto mt-6 space-y-3">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks found</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleComplete}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>

      <p className="text-center mt-6 text-gray-600">
        {remainingCount} task(s) remaining
      </p>
    </div>
  );
};

export default App;
