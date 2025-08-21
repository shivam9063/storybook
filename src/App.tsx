import React, { useState } from "react";
import { InputField } from "./components/Inputfield";
import { DataTable, Column } from "./components/Datatable";

type User = {
  id: number;
  name: string;
  email: string;
};

const columns: Column<User>[] = [
  { key: "1", title: "Name", dataIndex: "name", sortable: true },
  { key: "2", title: "Email", dataIndex: "email", sortable: true },
];

const dummyData: User[] = [
  { id: 1, name: "Shivam", email: "shivam@example.com" },
  { id: 2, name: "Ankit", email: "ankit@example.com" },
  { id: 3, name: "Riya", email: "riya@example.com" },
];

function App() {
  const [inputValue, setInputValue] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (!/\S+@\S+\.\S+/.test(e.target.value)) {
      setEmailError("Invalid email address");
    } else {
      setEmailError("");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Demo App</h1>

      <InputField
        label="Username"
        placeholder="Enter your username"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        helperText="This is a demo input field"
        showClear
      />

      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChange={handleEmailChange}
        invalid={!!emailError}
        errorMessage={emailError}
        type="email"
      />

      <InputField
        label="Password"
        placeholder="Enter your password"
        type="password"
      />

      <DataTable data={dummyData} columns={columns} selectable />
    </div>
  );
}

export default App;
