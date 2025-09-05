import React, { useEffect, useState } from "react";

export default function App() {
  const [records, setRecords] = useState([]);
  const [fullName, setFullName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [gender, setGender] = useState("Male");
  const [dob, setDob] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("Unmarried");

  useEffect(() => {
    fetch("/api/cousins")
      .then((res) => res.json())
      .then((data) => setRecords(data));
  }, []);

  const addCousin = async (e) => {
    e.preventDefault();
    const newCousin = { fullName, fatherName, gender, dob, maritalStatus };
    const res = await fetch("/api/cousins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCousin),
    });
    const data = await res.json();
    setRecords([data, ...records]);
    setFullName("");
    setFatherName("");
    setDob("");
    setMaritalStatus("Unmarried");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">👨‍👩‍👧‍👦 Cousins Registry</h1>

      <form onSubmit={addCousin} className="space-y-3 mb-6">
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <input
          type="text"
          placeholder="Father Name"
          value={fatherName}
          onChange={(e) => setFatherName(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option>Male</option>
          <option>Female</option>
        </select>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />
        <select
          value={maritalStatus}
          onChange={(e) => setMaritalStatus(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option>Unmarried</option>
          <option>Married</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Cousin
        </button>
      </form>

      <ul className="space-y-2">
        {records.map((r) => (
          <li key={r.id} className="border p-3 rounded">
            <strong>{r.fullname}</strong> (Father: {r.fathername}) –{" "}
            {r.gender}, {r.maritalstatus}
          </li>
        ))}
      </ul>
    </div>
  );
}
