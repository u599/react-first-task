import React from "react";

function Child({ name, age, role, location, skills }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Role:</strong> {role}</p>
      <p><strong>Location:</strong> {location}</p>
      <p><strong>Skills:</strong> {skills.join(", ")}</p>
    </div>
  );
}

export default Child;