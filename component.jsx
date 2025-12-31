
import React from "react";

const HeavyComponent = React.memo(() => {
  console.log("🔥 HeavyComponent rendered");

  // Simulating heavy UI work
  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i;
  }

  return (
    <div style={{ padding: "20px", background: "#f0f0f0" }}>
      <h3>Heavy Component</h3>
      <p>This component renders only once.</p>
    </div>
  );
});

export default HeavyComponent;
