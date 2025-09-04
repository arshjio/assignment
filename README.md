<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Assignment - README</title>
</head>
<body>

  <h1>Assignment</h1>
  <p>This project contains <strong>two reusable UI components</strong> built with <strong>React, TypeScript, and TailwindCSS</strong>.</p>

  <h2>✨ Components</h2>

  <h3>1. InputField</h3>
  <ul>
    <li>Variants: outlined, filled, ghost</li>
    <li>Sizes: sm, md, lg</li>
    <li>States: disabled, invalid, loading</li>
    <li>Helper text + error message</li>
  </ul>

  <h3>2. DataTable</h3>
  <ul>
    <li>Dynamic columns and rows</li>
    <li>Fallback when no data</li>
    <li>Styled with Tailwind</li>
  </ul>

  <h2>📂 Project Structure</h2>
  <pre>
assignment/
├── src/
│   ├── components/
│   │   ├── InputField.tsx
│   │   └── DataTable.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── README.html
  </pre>

  <h2>🚀 Usage</h2>
  <pre>
import InputField from "./components/InputField";
import DataTable from "./components/DataTable";

export default function App() {
  const columns = ["Name", "Email", "Role"];
  const rows = [
    { Name: "Alice", Email: "alice@mail.com", Role: "Admin" },
    { Name: "Bob", Email: "bob@mail.com", Role: "User" },
    { Name: "Charlie", Email: "charlie@mail.com", Role: "Editor" },
  ];

  return (
    &lt;div&gt;
      &lt;h1&gt;Assignment&lt;/h1&gt;
      &lt;InputField /&gt;
      &lt;DataTable columns={columns} rows={rows} /&gt;
    &lt;/div&gt;
  );
}
  </pre>

  <h2>🛠️ Tech Stack</h2>
  <ul>
    <li>React (with TypeScript)</li>
    <li>TailwindCSS</li>
    <li>Vite</li>
  </ul>

</body>
</html>
