import React, { useMemo, useState, useEffect } from "react";
import {
  FiCheck,
  FiClipboard,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import { useNavigate } from "react-router";
import { toast } from "react-fox-toast";

import "./Dashboard.css";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../../apis/apis";
import LoadingState from "../../components/common/LoadingState";

const Dashboard = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  const [error, setError] = useState("");

  const getAllTasks = async () => {
    try {
      setIsLoading(true);
      setError("");

      const data = await getTasks();

      setTasks(data);
    } catch (error) {
      console.error("error", error);

      setError("Unable to load tasks.");
      toast.error("Unable to load tasks.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllTasks();
  }, []);

  const completedTasks = useMemo(() => {
    return tasks.filter((task) => task.completed).length;
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    switch (activeFilter) {
      case "active":
        return tasks.filter((task) => !task.completed);

      case "completed":
        return tasks.filter((task) => task.completed);

      default:
        return tasks;
    }
  }, [tasks, activeFilter]);

  const handleAddTask = async (event) => {
    event.preventDefault();

    const title = taskTitle.trim();

    if (!title) {
      toast.error("Task title is required.");
      return;
    }

    try {
      setIsCreating(true);

      const newTask = await createTask({
        title,
        completed: false,
        userId: 1,
      });

      setTasks((prevTasks) => [...prevTasks, newTask]);

      setTaskTitle("");

      toast.success("Task created successfully.");
    } catch (error) {
      console.error("Failed to create task:", error);

      toast.error("Failed to create task.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleToggleTask = async (event, task) => {
    event.stopPropagation();

    try {
      setUpdatingTaskId(task.id);

      const updatedTask = await updateTask(task.id, {
        completed: !task.completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((currentTask) =>
          currentTask.id === task.id
            ? {
                ...currentTask,
                ...updatedTask,
                completed: !task.completed,
              }
            : currentTask
        )
      );

      toast.success(
        !task.completed
          ? "Task marked as completed."
          : "Task marked as active."
      );
    } catch (error) {
      console.error("Failed to update task:", error);

      toast.error("Failed to update task.");
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const handleDeleteTask = async (event, taskId) => {
    event.stopPropagation();

    try {
      setDeletingTaskId(taskId);

      await deleteTask(taskId);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== taskId)
      );

      toast.success("Task deleted successfully.");
    } catch (error) {
      console.error("Failed to delete task:", error);

      toast.error("Failed to delete task.");
    } finally {
      setDeletingTaskId(null);
    }
  };

  const handleTaskClick = (taskId) => {
    navigate(`/tasks/${taskId}`);
  };

  return (
    <section className="dashboard">
      {/* dashboard header */}
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <h1>TaskFlow Dashboard</h1>

          <p>Manage your tasks and stay productive</p>
        </div>

        <div className="completed-counter">
          <div className="completed-counter-icon">
            <FiCheck size={22} />
          </div>

          <div className="completed-counter-content">
            <span>Completed Tasks</span>

            <strong>
              {completedTasks}
              <small>/ {tasks.length}</small>
            </strong>
          </div>
        </div>
      </header>

      {/* add task */}
      <form className="task-form" onSubmit={handleAddTask}>
        <div className="task-input-wrapper">
          <input
            type="text"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
            placeholder="Enter a new task..."
            aria-label="Task title"
            disabled={isCreating}
          />
        </div>

        <button
          type="submit"
          className="add-task-button"
          disabled={isCreating}
        >
          <FiPlus size={20} />

          <span>{isCreating ? "Adding..." : "Add Task"}</span>
        </button>
      </form>

      {/* task list */}
      <section className="tasks-card">
        <div className="tasks-header">
          <h2>Your Tasks</h2>

          <div className="task-filters">
            <button
              type="button"
              className={activeFilter === "all" ? "active" : ""}
              onClick={() => setActiveFilter("all")}
            >
              All
            </button>

            <button
              type="button"
              className={activeFilter === "active" ? "active" : ""}
              onClick={() => setActiveFilter("active")}
            >
              Active
            </button>

            <button
              type="button"
              className={activeFilter === "completed" ? "active" : ""}
              onClick={() => setActiveFilter("completed")}
            >
              Completed
            </button>
          </div>
        </div>

        {isLoading ? (
          <LoadingState message="Loading tasks..." />
        ) : error ? (
          <div className="dashboard-empty-state">
            <FiClipboard size={34} />

            <h3>Unable to load tasks</h3>

            <p>{error}</p>

            <button type="button" onClick={getAllTasks}>
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="task-list">
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <div
                    className={`task-item ${
                      task.completed ? "completed" : ""
                    }`}
                    key={task.id}
                    onClick={() => handleTaskClick(task.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        handleTaskClick(task.id);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className={`task-checkbox ${
                        task.completed ? "checked" : ""
                      }`}
                      onClick={(event) =>
                        handleToggleTask(event, task)
                      }
                      disabled={updatingTaskId === task.id}
                      aria-label={
                        task.completed
                          ? "Mark task as active"
                          : "Mark task as completed"
                      }
                    >
                      {task.completed && <FiCheck size={14} />}
                    </button>

                    <span className="task-title">
                      {task.title}
                    </span>

                    {task.completed && (
                      <span className="task-status">Completed</span>
                    )}

                    <button
                      type="button"
                      className="delete-task-button"
                      onClick={(event) =>
                        handleDeleteTask(event, task.id)
                      }
                      disabled={deletingTaskId === task.id}
                      aria-label={`Delete ${task.title}`}
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="dashboard-empty-state">
                  <FiClipboard size={34} />

                  <h3>No tasks found</h3>

                  <p>
                    {activeFilter === "completed"
                      ? "You don't have any completed tasks yet."
                      : activeFilter === "active"
                        ? "You don't have any active tasks."
                        : "Create your first task to get started."}
                  </p>
                </div>
              )}
            </div>

            {/* task summary */}
            <div className="tasks-summary">
              <FiClipboard size={17} />

              <span>
                {tasks.length}{" "}
                {tasks.length === 1 ? "task" : "tasks"} in total
              </span>

              <span className="summary-separator">•</span>

              <span>
                {tasks.length - completedTasks} remaining
              </span>
            </div>
          </>
        )}
      </section>
    </section>
  );
};

export default Dashboard;