import React from "react";
import Child from "./Child";

function Parent() {
  return (
    <div className="parent">
      <h1>Team Members</h1>
      <Child 
        name="Rajesh kathi" 
        age={28} 
        role="Frontend Developer" 
        location="Ongole" 
        skills={["React", "CSS", "JavaScript"]} 
      />
      <Child 
        name="Khasim bhai" 
        age={25} 
        role="Backend Developer" 
        location="vizag" 
        skills={["Node.js", "Express", "MongoDB"]} 
      />
      <Child 
        name="munro" 
        age={25} 
        role="UI/UX Designer" 
        location="hyderabad" 
        skills={["Figma", "Photoshop", "Illustrator"]} 
      />
    </div>
  );
}

export default Parent;