import { motion } from "framer-motion";
import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import clsx from "clsx";

export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      exit={{ opacity: 0, translateY: -8 }}
      className={clsx(
        "group flex items-center justify-between rounded-xl border p-3 sm:p-4 hover:shadow-soft transition",
        task.completed ? "bg-green-50 border-green-200" : "bg-white"
      )}
    >
      {/* Toggle complete */}
      <button
        onClick={() => onToggle(task)}
        className="flex items-center gap-3"
        title={task.completed ? "Mark as pending" : "Mark as completed"}
      >
        {task.completed ? (
          <CheckCircle2 className="h-6 w-6 text-green-600" />
        ) : (
          <Circle className="h-6 w-6 text-gray-400" />
        )}
        <span
          className={clsx(
            "text-sm sm:text-base",
            task.completed && "line-through text-gray-500"
          )}
        >
          {task.title}
        </span>
      </button>

      {/* Delete task */}
      <button
        onClick={() => onDelete(task)}
        className="p-2 rounded-lg hover:bg-red-50 text-red-500 hover:text-red-600"
        title="Delete Task"
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </motion.li>
  );
}
