
import React from "react";

function App() {
  return (
    <div>
      <h2>Registration Form</h2>

      <label>Name:</label>
      <input type="text" placeholder="Enter Name" />
      <br /><br />

      <label>Email:</label>
      <input type="email" placeholder="Enter Email" />
      <br /><br />

      <label>Password:</label>
      <input type="password" placeholder="Enter Password" />
      <br /><br />

      <label>Mobile:</label>
      <input type="number" placeholder="Enter Mobile Number" />
      <br /><br />

      <button>Register</button>
    </div>
  );
}

export default App;
