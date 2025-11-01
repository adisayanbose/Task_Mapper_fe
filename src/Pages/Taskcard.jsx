import ProgressBar from "@ramonak/react-progress-bar";
import { ArrowLeft, Edit, EditIcon, Minus, Plus, Trash } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const Taskcard = () => {
  const location = useLocation();
  const taskList = location.state;
  const navigate = useNavigate();
  const [progress, setprogress] = useState(0);
  const [tasks, settasks] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    async function fetchdata() {
      let res = await axios.get(
        `http://localhost:8080/task-lists/${taskList.id}/tasks`
      );
      settasks(res.data);
      setloading(false);
    }
    fetchdata();
  }, []);
  useEffect(() => {
    let tottasks = tasks.length;
    let comptasks = tasks.filter((task) => task.taskStatus === "CLOSED").length;
    setprogress((comptasks / tottasks) * 100);
  }, [tasks]);
  return (
    <div className="w-full h-full flex justify-center items-center text-white">
      <div className="flex flex-col gap-3 w-4xl">
        <div className="flex justify-between items-center gap-3 ">
          <div
            className="border-2 px-9 py-3 rounded-2xl bg-gray-500 hover:cursor-pointer hover:bg-gray-700"
            onClick={() => {
              navigate(-1);
            }}
          >
            <ArrowLeft />
          </div>
          <h1 className="text-2xl">{taskList.title}</h1>
          <div
            className="border-2 px-9 py-3 rounded-2xl bg-gray-500 hover:cursor-pointer hover:bg-gray-700"
            onClick={() => {
              navigate(`/edit-task-list/${taskList.id}`, { state: taskList });
            }}
          >
            <Edit />
          </div>
        </div>
        <div className="flex flex-col gap-3 outline-none">
          <ProgressBar bgColor="#2b7eff" completed={progress} customLabel=" " />
          <button
            onClick={() => {
              navigate(`new-task`);
            }}
            className="flex w-full justify-center items-center py-3 text-2xl gap-2 rounded-2xl bg-gray-500 hover:bg-blue-500 hover:cursor-pointer"
          >
            <Plus /> Add Task
          </button>
        </div>

        <div className="w-full border rounded-2xl p-4 flex flex-col gap-2">
          <div className="grid grid-cols-[1fr_3fr_1fr_2fr_2fr] gap-2 bg-gray-500 p-2 rounded-2xl">
            <span>Completed</span>
            <span>Title</span>
            <span>Priority</span>
            <span>Due Date</span>
            <span>Actions</span>
          </div>
          <div className="w-full h-1 bg-white"></div>
          <div className="bg-gray-500 grid rounded-2xl p-2 min-h-54 max-h-54  overflow-scroll">
            {loading ? (
              <div className="flex h-full justify-center items-center animate-pulse ">
                <h1 className="text-4xl font-extrabold">Loading Tasks... </h1>
              </div>
            ) : (
              <div className="grid content-start">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="grid grid-cols-[1fr_3fr_1fr_2fr_2fr] items-center  gap-x-2 p-2 rounded-xl"
                  >
                    <input
                      type="checkbox"
                      checked={task.taskStatus === "CLOSED"}
                      onChange={async (e) => {
                        settasks((prevtasks) =>
                          prevtasks.map((t) =>
                            t.id === task.id
                              ? {
                                  ...t,
                                  taskStatus: e.target.checked
                                    ? "CLOSED"
                                    : "OPEN",
                                }
                              : t
                          )
                        );
                        const res = await axios.put(
                          `http://localhost:8080/task-lists/${taskList.id}/tasks/${task.id}`,
                          { taskStatus: e.target.checked ? "CLOSED" : "OPEN" }
                        );
                      }}
                      className="size-4 justify-self-center appearance-none border-2 border-white bg-transparent rounded-sm cursor-pointer checked:bg-blue-500"
                    />
                    <span className="text-lg">{task.title}</span>
                    <span className="text-lg">{task.taskPriority}</span>
                    <span className="text-lg">{task.dueDate}</span>
                    <div className="grid grid-cols-2 gap-2 justify-center">
                      <div
                        className="border py-2 px-7 flex items-center justify-center  rounded-2xl cursor-pointer hover:bg-gray-600"
                        onClick={() => {
                          navigate(`edit-task/${task.id}`, { state: task });
                        }}
                      >
                        <EditIcon className="self-center" />
                      </div>
                      <div
                        className="border py-2 px-7 flex justify-center items-center rounded-2xl cursor-pointer hover:bg-gray-600"
                        onClick={async () => {
                          let res = await axios.delete(
                            `http://localhost:8080/task-lists/${taskList.id}/tasks/${task.id}`
                          );
                          settasks((prevtasks) =>
                            prevtasks.filter((t) => t.id !== task.id)
                          );
                        }}
                      >
                        <Trash />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="w-full flex justify-end">
          <button
            className="flex gap-3 bg-red-500 py-3 px-2 rounded-2xl hover:cursor-pointer"
            onClick={async () => {
              let res = await axios.delete(
                `http://localhost:8080/task-list/${taskList.id}`
              );
              console.log(res);
              navigate(-1);
            }}
          >
            <Minus />
            Delete TaskList
          </button>
        </div>
      </div>
    </div>
  );
};

export default Taskcard;
