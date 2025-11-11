import React, { useState, useEffect, FormEvent } from 'react';
import { Todo } from './types';
import TodoItem from './components/TodoItem';

const PlusIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
);

const App: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>(() => {
        try {
            const savedTodos = localStorage.getItem('todos');
            return savedTodos ? JSON.parse(savedTodos) : [];
        } catch (error) {
            console.error("Failed to parse todos from localStorage", error);
            return [];
        }
    });

    const [newTodoText, setNewTodoText] = useState<string>('');

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const handleAddTodo = (e: FormEvent) => {
        e.preventDefault();
        if (newTodoText.trim() === '') return;
        
        const newTodo: Todo = {
            id: Date.now().toString(),
            text: newTodoText,
            completed: false,
        };
        
        setTodos(prevTodos => [newTodo, ...prevTodos]);
        setNewTodoText('');
    };

    const handleToggleTodo = (id: string) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const handleDeleteTodo = (id: string) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    const activeTodosCount = todos.filter(todo => !todo.completed).length;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-900 font-sans">
            <div className="w-full max-w-lg mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8">
                <header className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white">To-Do List</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">A simple way to manage your tasks.</p>
                </header>

                <form onSubmit={handleAddTodo} className="flex items-center gap-3 mb-6">
                    <input
                        type="text"
                        value={newTodoText}
                        onChange={(e) => setNewTodoText(e.target.value)}
                        placeholder="Add a new task..."
                        className="flex-grow p-3 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 rounded-lg text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition duration-300 ease-in-out"
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
                        disabled={!newTodoText.trim()}
                        aria-label="Add new todo"
                    >
                       <PlusIcon />
                    </button>
                </form>

                <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                    <ul className="space-y-3 max-h-[40vh] overflow-y-auto pr-2">
                        {todos.length > 0 ? (
                            todos.map(todo => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    onToggle={handleToggleTodo}
                                    onDelete={handleDeleteTodo}
                                />
                            ))
                        ) : (
                            <p className="text-center text-slate-500 dark:text-slate-400 py-4">No tasks yet. Add one above!</p>
                        )}
                    </ul>
                </div>
                
                {todos.length > 0 && (
                    <footer className="mt-6 text-center text-slate-500 dark:text-slate-400 text-sm">
                        <p>{activeTodosCount} {activeTodosCount === 1 ? 'task' : 'tasks'} remaining</p>
                    </footer>
                )}
            </div>
        </div>
    );
};

export default App;
