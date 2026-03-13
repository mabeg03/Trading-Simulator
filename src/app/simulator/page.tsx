"use client";

import { useRouter } from "next/navigation";

export default function SimulatorHub() {
const router = useRouter();

const tools = [
{
name: "Candlestick Pattern Recognition",
path: "/simulator/candlestick",
},
{
name: "Multi Asset Chart",
path: "/simulator/multi-asset-chart",
},
{
name: "Portfolio Simulator",
path: "/simulator/portfolio-simulator",
},
];

return (
<div style={{ background: "#111", minHeight: "100vh", padding: "40px", color: "white" }}>
<h1 style={{ textAlign: "center", marginBottom: "40px" }}>
Trading Simulators </h1>
  <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
    gap: "20px"
  }}>
    {tools.map((tool) => (
      <div
        key={tool.name}
        onClick={() => router.push(tool.path)}
        style={{
          background: "#222",
          padding: "30px",
          borderRadius: "10px",
          cursor: "pointer",
          textAlign: "center",
          fontSize: "18px"
        }}
      >
        {tool.name}
      </div>
    ))}
  </div>
</div>

);
}
