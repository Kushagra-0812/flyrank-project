import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("Light");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("Name is required");
      return;
    }

    if (!email.includes("@")) {
      setMessage("Enter a valid email");
      return;
    }

    setMessage("Settings saved successfully!");
  };

  return (
    <div style={{ padding: "30px", maxWidth: "400px", margin: "auto" }}>
      <h1>Settings Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />
        <br />

        <label>Email</label>
        <br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <br />

        <label>Theme</label>
        <br />
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
        >
          <option>Light</option>
          <option>Dark</option>
        </select>

        <br />
        <br />

        <button type="submit">Save Settings</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default App;