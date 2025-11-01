import axios from "axios";
import { ArrowLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Update_TaskList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const taskList = location.state;
  const [title, setitle] = useState(taskList.title);
  const [description, setdescription] = useState(taskList.description);
  return (
    <div className="h-full w-full flex justify-center items-center">
      <div className="flex flex-col gap-10 text-white w-sm">
        <div className="text-white flex justify- items-center gap-10">
          <div
            className="bg-gray-500 py-3 px-7 rounded-2xl hover:bg-gray-600 hover:cursor-pointer"
            onClick={() => {
              navigate(-1);
            }}
          >
            <ArrowLeft />
          </div>
          <h1 className="text-3xl">Update Task List</h1>
        </div>
        <div className="flex flex-col gap-3 h-80">
          <div className="bg-gray-500 rounded-2xl p-3 text-white h-2/7 flex flex-col gap-1 ">
            <h1 className="text-lg">Title</h1>
            <textarea
              value={title}
              className="w-full outline-0 text-xl flex-1 resize-none "
              placeholder="Enter task list title"
              onChange={(e) => {
                setitle(e.target.value);
              }}
            />
          </div>
          <div className="bg-gray-500 p-3 rounded-2xl h-5/7 flex flex-col gap-3">
            <h1 className="text-lg">Description</h1>
            <textarea
              value={description}
              className="w-full outline-0 text-xl flex-1 resize-none"
              placeholder="Enter task list description (optional) "
              onChange={(e) => {
                setdescription(e.target.value);
              }}
            ></textarea>
          </div>
        </div>
        <div>
          <button
            className="bg-blue-500 p-3 rounded-2xl hover:bg-blue-600 hover:cursor-pointer"
            onClick={async () => {
              console.log(taskList.id);
              let res = await axios.put(
                `http://localhost:8080/task-list/${taskList.id}`,
                {
                  title: `${title}`,
                  description: `${description}`,
                }
              );
              console.log(res.data);
              navigate(-1);
            }}
          >
            Update Task List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Update_TaskList;
