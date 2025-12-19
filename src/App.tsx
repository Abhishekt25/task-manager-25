import { TaskProvider } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          <ThemeToggle />
          
          <div className="container mx-auto px-4 py-8">
            <header className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
                Task Manager
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Organize your tasks with drag-and-drop, themes, and persistence
              </p>
            </header>

            <main className="max-w-6xl mx-auto">
              <TaskForm />
              <FilterButtons />
              <TaskList />
            </main>
          </div>
        </div>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;