import axios from "axios";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const Edit_Task = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const task = location.state;
  const [priority, setpriority] = useState(task.taskPriority);
  const [title, setitle] = useState(task.title);
  const [description, setdescription] = useState(task.description);
  const [dueDate, setdueDate] = useState(task.dueDate);
  const { taskListId } = useParams();
  return (
    <div className="h-full w-full flex justify-center items-center">
      <div className="flex flex-col gap-10 text-white w-md">
        <div className="text-white flex justify-start items-center">
          <div
            className="bg-gray-500 py-3 px-7 rounded-2xl hover:bg-gray-600 hover:cursor-pointer"
            onClick={() => {
              navigate(-1);
            }}
          >
            <ArrowLeft />
          </div>
          <h1 className="text-3xl flex-1 flex justify-center">Edit Task</h1>
        </div>
        <div className="flex flex-col gap-3 h-80">
          <div className="bg-gray-500 rounded-2xl p-3 text-white h-2/7 flex flex-col gap-1 ">
            <h1 className="text-lg">Title</h1>
            <textarea
              className="w-full outline-0 text-xl flex-1 resize-none "
              placeholder="Enter task list title"
              onChange={(e) => {
                setitle(e.target.value);
              }}
              value={title}
            />
          </div>
          <div className="bg-gray-500 p-3 rounded-2xl h-5/7 flex flex-col gap-3">
            <h1 className="text-lg">Description</h1>
            <textarea
              className="w-full outline-0 text-xl flex-1 resize-none"
              placeholder="Enter task list description (optional) "
              value={description}
              onChange={(e) => {
                setdescription(e.target.value);
              }}
            ></textarea>
          </div>
          <div className="text-lg bg-gray-500 w-full p-3 rounded-2xl ">
            <h1>Due date (optional)</h1>
            <input
              type="date"
              name=""
              id=""
              value={dueDate}
              className="w-full outline-none text-gray-300 custom-date-picker"
              onChange={(e) => {
                setdueDate(e.target.value);
              }}
            />
          </div>
        </div>
        <div className="w-full flex gap-2 p-0.5">
          <div>
            <input
              type="radio"
              name="priority"
              id="high-priority"
              value="HIGH priority"
              className="hidden peer"
              checked={priority === "HIGH"}
              onChange={() => {
                setpriority("HIGH");
              }}
            />
            <label
              htmlFor="high-priority"
              className="flex justify-center items-center bg-gray-500 px-5 py-3 rounded-2xl cursor-pointer peer-checked:bg-blue-500"
            >
              HIGH priority
            </label>
          </div>
          <div>
            <input
              type="radio"
              name="priority"
              id="medium-priority"
              value="MEDIUM priority"
              className="hidden peer"
              checked={priority === "MEDIUM"}
              onChange={() => {
                setpriority("MEDIUM");
              }}
            />
            <label
              htmlFor="medium-priority"
              className="flex justify-center items-center bg-gray-500 px-5 py-3 rounded-2xl cursor-pointer peer-checked:bg-blue-500"
            >
              MEDIUM priority
            </label>
          </div>
          <div>
            <input
              type="radio"
              name="priority"
              id="LOW-priority"
              value="LOW priority"
              className="hidden peer"
              checked={priority === "LOW"}
              onChange={() => {
                setpriority("LOW");
              }}
            />
            <label
              htmlFor="LOW-priority"
              className="flex justify-center items-center bg-gray-500 px-5 py-3 rounded-2xl cursor-pointer peer-checked:bg-blue-500"
            >
              LOW priority
            </label>
          </div>
        </div>
        <div className="w-full">
          <button
            className="bg-blue-500 w-full p-3 rounded-2xl hover:bg-blue-600 hover:cursor-pointer"
            onClick={async () => {
              let res = await axios.put(
                `http://localhost:8080/task-lists/${taskList.id}/tasks/${task.id}`,
                {
                  title: `${title}`.toUpperCase(),
                  description: `${description}`,
                  taskStatus: "OPEN",
                  taskPriority: `${priority}`,
                  dueDate: `${dueDate}`,
                }
              );
              console.log(res.data);
              navigate(-1);
            }}
          >
            Create Task List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Edit_Task;
