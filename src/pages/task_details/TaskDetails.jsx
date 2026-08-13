import React, { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiCheck,
  FiClipboard,
  FiTrash2,
  FiUser,
  FiFileText,
} from "react-icons/fi";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-fox-toast";

import "./TaskDetails.css";
import {
  getTaskById,
  deleteTask,
} from "../../apis/apis";
import LoadingState from "../../components/common/LoadingState";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const getTaskDetails = async () => {
    try {
      setIsLoading(true);
      setError(""); 
      const data = await getTaskById(id); 
      console.log("data", data)
      setTask(data);
    } catch (error) {
      console.error("error", error); 
      setError("Unable to load task details.");
      toast.error("Unable to load task details.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getTaskDetails();
  }, [id]);

  const handleDeleteTask = async () => {
    try {
      setIsDeleting(true);

      await deleteTask(id);

      toast.success("Task deleted successfully.");

      navigate("/");
    } catch (error) {
      console.error("Failed to delete task:", error);

      toast.error("Failed to delete task.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <section className="task-details-page">
        <LoadingState message="Loading task details..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="task-details-page">
        <div className="task-details-error">
          <FiClipboard size={36} />

          <h2>Unable to load task</h2>

          <p>{error}</p>

          <div className="task-details-error-actions">
            <button
              type="button"
              className="task-back-button"
              onClick={handleBack}
            >
              <FiArrowLeft size={18} />
              Back
            </button>

            <button
              type="button"
              className="task-retry-button"
              onClick={getTaskDetails}
            >
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!task) {
    return null;
  }

  return (
    <section className="task-details-page">
      <div className="task-details-header">
        <button
          type="button"
          className="task-back-button"
          onClick={handleBack}
        >
          <FiArrowLeft size={18} />
          Back
        </button>

        <span className="task-details-label">
          Task Details
        </span>
      </div>

      <div className="task-details-card">
        <div className="task-details-card-header">
          <div>
            <span className="task-details-eyebrow">
              Task #{task.id}
            </span>

            <h1>{task.title}</h1>
          </div>

          <div
            className={`task-details-status ${
              task.completed ? "completed" : "active"
            }`}
          >
            <span className="status-dot" />

            {task.completed ? "Completed" : "Active"}
          </div>
        </div>

        <div className="task-details-grid">
          <div className="task-detail-item">
            <div className="task-detail-icon">
              <FiClipboard size={18} />
            </div>

            <div>
              <span>Task ID</span>
              <strong>{task.id}</strong>
            </div>
          </div>

          <div className="task-detail-item">
            <div className="task-detail-icon">
              <FiUser size={18} />
            </div>

            <div>
              <span>User ID</span>
              <strong>{task.userId}</strong>
            </div>
          </div>

          <div className="task-detail-item">
            <div className="task-detail-icon">
              <FiCheck size={18} />
            </div>

            <div>
              <span>Status</span>
              <strong>
                {task.completed ? "Completed" : "Active"}
              </strong>
            </div>
          </div>
        </div>

        <div className="task-description">
          <div className="task-description-heading">
            <FiFileText size={18} /> 
            <h2>Description</h2>
          </div>

          <p>
            This is a placeholder description for this task. Additional task details can be added here in the future.
          </p>
        </div>

        <div className="task-details-actions">
          <button
            type="button"
            className="task-delete-button"
            onClick={handleDeleteTask}
            disabled={isDeleting}
          >
            <FiTrash2 size={18} />  
            {isDeleting ? "Deleting..." : "Delete Task"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default TaskDetails;