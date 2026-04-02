import React, { useState } from "react";
import StudentList from "./StudentList";
import AddStudent from "./AddStudent";

function App() {
  const [selected, setSelected] = useState(null);

  const refresh = () => {
    window.location.reload();
  };

  return (
    <div>
      <AddStudent selected={selected} refresh={refresh} />
      <StudentList onEdit={setSelected} />
    </div>
  );
}

export default App;