function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      <div
        className="p-6 rounded-xl"
        style={{
          backgroundColor: "var(--color-bg-elevated)",
          border: "1px solid var(--color-border)",
        }}
      >
        <h1
          className="text-2xl font-medium mb-2"
          style={{ color: "var(--color-text-primary)" }}
        >
          📊 Venue Analytics Dashboard
        </h1>
        <p style={{ color: "var(--color-text-secondary)" }}>
          Design tokens working!
        </p>
        <span
          className="inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium"
          style={{
            backgroundColor: "var(--color-accent-bg)",
            color: "var(--color-accent)",
          }}
        >
          Amber accent
        </span>
      </div>
    </div>
  );
}

export default App;
