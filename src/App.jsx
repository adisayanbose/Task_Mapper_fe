import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Add_TaskList from "./Pages/Add_TaskList";
import Taskcard from "./Pages/Taskcard";
import Update_TaskList from "./Pages/update_TaskList";
import Add_Task from "./Pages/Add_Task";
import Edit_Task from "./Pages/Edit_Task";

const App = () => {
  return (
    <BrowserRouter>
      <div className="h-screen w-screen bg-black">
        <Routes>
          <Route path="/"  element={<Home />} />
          <Route path="/new-task-list" element={<Add_TaskList />} />
          <Route path="/task-lists/:taskListId" element={<Taskcard />} /> 
          <Route path="/edit-task-list/:taskListId" element={<Update_TaskList />} />    
          <Route path="/task-lists/:taskListId/new-task" element={<Add_Task />} />    
          <Route path="/task-lists/:taskListId/edit-task/:taskId" element={<Edit_Task />}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
};
export default App;
