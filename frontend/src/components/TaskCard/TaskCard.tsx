'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit, Trash2, CheckCircle, Circle } from 'lucide-react';
import { Task } from '@/lib/types';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (taskId: string | number) => void;
  onDelete: (taskId: string | number) => void;
  onEdit: (task: Task) => void;
}

// Function to get category color
const getCategoryColor = (category: string | undefined) => {
  if (!category) return 'bg-brand-card border-brand-border text-gray-300';

  switch (category) {
    case 'Design':
      return 'bg-brand-red/10 border-brand-red/30 text-brand-red-light';
    case 'Work':
      return 'bg-purple-500/10 border-purple-500/30 text-purple-400';
    case 'Personal':
      return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
    case 'Urgent':
      return 'bg-brand-red border-brand-red/50 text-white font-bold';
    default:
      return 'bg-brand-card border-brand-border text-gray-300';
  }
};

// Function to get priority color
const getPriorityColor = (priority: string | undefined) => {
  if (!priority) return 'bg-brand-card border-brand-border text-gray-300';

  switch (priority) {
    case 'low':
      return 'bg-green-500/10 border-green-500/30 text-green-400';
    case 'medium':
      return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
    case 'high':
      return 'bg-brand-red/20 border-brand-red/50 text-brand-red-light';
    default:
      return 'bg-brand-card border-brand-border text-gray-300';
  }
};

// Function to render tags
const renderTags = (tags: string | undefined) => {
  if (!tags) return null;

  // Split tags by comma and trim whitespace
  const tagList = tags.split(',').map(tag => tag.trim()).filter(tag => tag);

  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {tagList.map((tag, index) => (
        <span
          key={index}
          className="text-xs bg-brand-card border border-brand-border text-gray-300 px-2 py-1 rounded-full"
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

export const TaskCard = ({ task, onToggleComplete, onDelete, onEdit }: TaskCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false); // Track deletion state

  // Handle delete with immediate feedback
  const handleDelete = async () => {
    setIsDeleting(true); // Show immediate feedback

    try {
      await onDelete(task.id); // Call the parent's delete function
      // Card will be hidden by parent component after successful deletion
    } catch (error) {
      console.error("Error deleting task:", error);
      setIsDeleting(false); // Revert to normal state if there's an error
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -4,
        boxShadow: "0 12px 32px -8px rgba(220, 38, 38, 0.25)"
      }}
      whileTap={{ scale: 0.985 }}
      className="bg-brand-card p-6 rounded-xl shadow-md border-2 border-brand-red/30 hover:border-brand-red/60 transition-all backdrop-blur-sm"
      style={{
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3), 0 1px 3px rgba(0, 0, 0, 0.2)"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start">
        {/* Checkbox on left */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className="mt-1 mr-4 focus:outline-none group"
          aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {task.completed ? (
            <CheckCircle className="w-6 h-6 text-brand-red transition-transform group-hover:scale-110" fill="currentColor" />
          ) : (
            <Circle className="w-6 h-6 text-gray-500 transition-all group-hover:text-brand-red group-hover:scale-110" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-lg tracking-tight leading-snug ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-sm mt-2 leading-relaxed ${task.completed ? 'text-gray-600' : 'text-gray-400'}`}>
              {task.description}
            </p>
          )}

          {/* Due date, priority, tags and category info */}
          <div className="flex flex-wrap gap-2 mt-3">
            {(task.dueDate || task.due_date) && (
              <span className="text-xs bg-brand-black/50 border border-brand-border text-gray-300 px-3 py-1.5 rounded-full font-medium">
                {(() => {
                  const dateValue = task.dueDate || task.due_date;
                  if (dateValue) {
                    // Fix: Ensure the browser treats this as UTC so it converts to Local Time
                    const safeDateString = typeof dateValue === 'string' && dateValue.endsWith('Z') ? dateValue : `${dateValue}Z`;

                    const date = new Date(safeDateString);

                    // Double Check: If the date is invalid, fallback to original string
                    if (isNaN(date.getTime())) return typeof dateValue === 'string' ? dateValue : "Invalid Date";

                    return date.toLocaleString('en-US', {
                      month: 'numeric',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                    });
                  }
                  return "No Due Date";
                })()}
              </span>
            )}
            {task.priority && (
              <span className={`text-xs px-3 py-1.5 rounded-full border font-medium ${getPriorityColor(task.priority)}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            )}
            {task.category && (
              <span className={`text-xs px-3 py-1.5 rounded-full border font-medium ${getCategoryColor(task.category)}`}>
                {task.category}
              </span>
            )}
            {renderTags(task.tags)}
          </div>

          {/* Status Badge */}
          {task.completed && (
            <span className="mt-3 inline-block bg-brand-red/20 border border-brand-red/50 text-brand-red-light px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              Completed
            </span>
          )}
        </div>

        {/* Action buttons on right - visible on hover */}
        <div className={`flex space-x-2 ml-3 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
          <button
            onClick={() => onEdit(task)}
            className="p-2.5 text-gray-400 hover:text-brand-red rounded-lg hover:bg-brand-red/10 transition-all hover:scale-110 active:scale-95"
            aria-label="Edit task"
            disabled={isDeleting}
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className={`p-2.5 rounded-lg transition-all ${isDeleting ? 'text-gray-600' : 'text-gray-400 hover:text-brand-red hover:bg-brand-red/10 hover:scale-110 active:scale-95'}`}
            aria-label="Delete task"
            disabled={isDeleting}
          >
            {isDeleting ? (
              <div className="flex items-center">
                <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};