import React from 'react';
import { Todo } from '../types';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

const TrashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);


const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
    return (
        <li 
            className={`
                flex items-center p-3 rounded-lg transition-all duration-300 ease-in-out group
                ${todo.completed ? 'bg-green-50 dark:bg-green-900/30' : 'bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-700'}
            `}
        >
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer flex-shrink-0"
                aria-labelledby={`todo-text-${todo.id}`}
            />
            <span
                id={`todo-text-${todo.id}`}
                className={`
                    flex-grow mx-4 break-words
                    ${todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}
                    transition-colors duration-300
                `}
            >
                {todo.text}
            </span>
            <button
                onClick={() => onDelete(todo.id)}
                className="text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 hover:text-red-500 dark:hover:text-red-400 focus:opacity-100 focus:text-red-500 transition-all duration-300 ease-in-out flex-shrink-0"
                aria-label={`Delete todo: ${todo.text}`}
            >
                <TrashIcon />
            </button>
        </li>
    );
};

export default TodoItem;
