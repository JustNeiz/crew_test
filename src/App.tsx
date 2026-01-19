import { useState } from "react";
import "./App.css";
import Input from "./components/Input/Input";
import Toast from "./components/Toast/Toast";
import SidebarMenu from "./components/SidebarMenu/SidebarMenu";

const sidebarItems = [
  { id: "home", label: "Home" },
  { id: "team", label: "Team" },
  {
    id: "settings",
    label: "Settings",
    children: [
      { id: "profile", label: "Profile" },
      { id: "billing", label: "Billing" },
    ],
  },
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [textValue, setTextValue] = useState("");
  const [clearableValue, setClearableValue] = useState("Clear me");
  const [numberValue, setNumberValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("hunter2");

  return (
    <div className="app">
      <div className="app-panel">
        <h1>UI Components Preview</h1>
        <div className="app-stack">
          <Input
            type="text"
            placeholder="Text input"
            value={textValue}
            onValueChange={setTextValue}
          />
          <Input
            type="text"
            clearable
            placeholder="Clearable input"
            value={clearableValue}
            onValueChange={setClearableValue}
          />
          <Input
            type="number"
            placeholder="Number input"
            value={numberValue}
            onValueChange={setNumberValue}
          />
          <Input
            type="password"
            clearable
            placeholder="Password input"
            value={passwordValue}
            onValueChange={setPasswordValue}
          />
        </div>
        <button type="button" onClick={() => setSidebarOpen(true)}>
          Open Sidebar
        </button>
      </div>
      <Toast message="Hello from the Toast" type="info" duration={3000} />
      <SidebarMenu
        isOpen={sidebarOpen}
        title="Workspace"
        items={sidebarItems}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}

export default App;
