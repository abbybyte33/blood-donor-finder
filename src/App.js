import React, { useEffect, useState } from "react";
import "./App.css";

const bloodGroups = ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"];

function App() {
  const [donors, setDonors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [requested, setRequested] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((user) => ({
          id: user.id,
          name: user.name,
          city: user.address.city,
          bloodGroup:
            bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
          available: Math.random() > 0.3,
        }));

        setDonors(mapped);
        setFiltered(mapped);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = donors;

    if (selectedGroup) {
      result = result.filter((d) => d.bloodGroup === selectedGroup);
    }

    if (searchCity) {
      result = result.filter((d) =>
        d.city.toLowerCase().includes(searchCity.toLowerCase())
      );
    }

    setFiltered(result);
  }, [selectedGroup, searchCity, donors]);

  const handleRequest = (id) => {
    setRequested({ ...requested, [id]: true });
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>🩸 Blood Donor Finder</h1>

      <h3>Total Donors: {filtered.length}</h3>

      <div className="controls">
        <select onChange={(e) => setSelectedGroup(e.target.value)}>
          <option value="">All Blood Groups</option>
          {bloodGroups.map((bg) => (
            <option key={bg}>{bg}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search by city"
          onChange={(e) => setSearchCity(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <h2>No donors found</h2>
      ) : (
        <div className="grid">
          {filtered.map((d) => (
            <div key={d.id} className="card">
              <h3>{d.name}</h3>
              <p><strong>Blood:</strong> {d.bloodGroup}</p>
              <p><strong>City:</strong> {d.city}</p>
              <p>
                <strong>Status:</strong>{" "}
                {d.available ? "Available 🟢" : "Not Available 🔴"}
              </p>

              <button
                disabled={!d.available || requested[d.id]}
                onClick={() => handleRequest(d.id)}
              >
                {requested[d.id] ? "Request Sent ✅" : "Request Help"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;