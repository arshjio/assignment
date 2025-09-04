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
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Frontend Assignment</h1>

      {/* InputField Section */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">InputField Component</h2>
        <InputField />
      </section>

      {/* DataTable Section */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">DataTable Component</h2>
        <DataTable columns={columns} rows={rows} />
      </section>
    </div>
  );
}
