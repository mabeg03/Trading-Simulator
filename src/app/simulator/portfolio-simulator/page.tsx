export default function PortfolioSimulator() {
  return (
    <div style={{ height: "100vh", background: "#111" }}>
      <iframe
        src="/simulator/portfolio-simulator/index.html"
        style={{
          width: "100%",
          height: "100%",
          border: "none"
        }}
        sandbox="allow-scripts allow-same-origin allow-forms"
      />
    </div>
  );
}