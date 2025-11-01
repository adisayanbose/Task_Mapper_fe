import ProgressBar from "@ramonak/react-progress-bar";
import { List } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const TaskList = ({ taskList }) => {
  const navigate = useNavigate();
  const [progress, setprogress] = useState(0);
  useEffect(() => {
    let calcprogress = (taskList.completed / taskList.tasks) * 100;
    setprogress(calcprogress);
  }, []);
  return (
    <div
      onClick={() => {
        navigate(`task-lists/${taskList.id}`, { state: taskList });
      }}
      className="w-full p-5 bg-gray-600 rounded-2xl hover:cursor-pointer hover:bg-gray-700 flex flex-col gap-3"
    >
      <div className="flex font-bold items-center  gap-2">
        <List size={20} />
        <h1 className="text-xl">{taskList.title}</h1>
      </div>
      <h1 className="text-gray-300 ">{taskList.tasks} Tasks</h1>
      <ProgressBar bgColor="#2b7eff" completed={progress} customLabel=" " />
    </div>
  );
};

export default TaskList;
