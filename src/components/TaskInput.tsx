import { useEffect, useRef } from "react";

type TaskInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  error: string;
};

const TaskInput: React.FC<TaskInputProps> = ({
  value,
  onChange,
  onSubmit,
  error,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <form onSubmit={onSubmit} className="flex justify-center gap-3">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`p-2 w-80 rounded-md border ${
          error ? "border-red-500" : "border-gray-400"
        }`}
        placeholder="Enter a task..."
      />
      <button
        type="submit"
        disabled={!!error || !value.trim()}
        className={`p-2 w-20 rounded-md text-white ${
          !!error || !value.trim()
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        Add
      </button>
    </form>
  );
};

export default TaskInput;
