import { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");
  console.log(name);

  return (
    <div>
      <h2>Student Name</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Hello {name}</h3>
    </div>
  );
}

export default StudentForm;
