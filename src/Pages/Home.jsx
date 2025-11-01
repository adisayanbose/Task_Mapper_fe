import axios from "axios";
import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskList from "../Components/TaskList";

const Home = () => {
  const navigate = useNavigate();
  const [tasklists, settasklists] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    async function fetchtasklists() {
      let res = await axios.get("http://localhost:8080/task-list");
      settasklists(res.data);
      setloading(false);
    }
    fetchtasklists();
  }, []);
  return (
    <div className="text-white h-full w-full flex justify-center items-center">
      <div className="flex flex-col gap-5 w-md ">
        <h1 className="font-bold text-4xl">My Task Lists</h1>
        <div className="w-full flex justify-center text-2xl">
          <button
            className="hover:bg-blue-600 py-3 rounded-3xl w-full flex gap-2 justify-center items-center cursor-pointer bg-blue-500"
            onClick={() => {
              navigate("new-task-list");
            }}
          >
            <Plus className="size-7" /> {/* inherits font size */}
            <p className="">Create New Task List</p>
          </button>
        </div>
        {loading ? (
        <div className="w-full flex justify-center animate-pulse text-gray-400">
          <h1 className="text-2xl">Loading task lists...</h1>
        </div>
      ) : (
        tasklists.map((taskList) => (
          <TaskList taskList={taskList} key={taskList.id} />
        ))
      )}
      </div>
    </div>
  );
};

export default Home;
