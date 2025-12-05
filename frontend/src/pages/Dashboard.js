import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTrips, createTrip, deleteTrip } from "../api/trips";
import { useAuth } from "../context/AuthContext";
import Navigation from "../components/Navigation";

function Dashboard() {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
  });
  const [error, setError] = useState("");

  const loadTrips = async () => {
    try {
      const res = await getTrips();
      setTrips(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTrip(form);
      setForm({ title: "", destination: "", startDate: "", endDate: "" });
      loadTrips();
    } catch (err) {
      setError(err.response?.data?.message || "Could not create trip");
    }
  };

  const handleDelete = async (id) => {
    await deleteTrip(id);
    setTrips((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div className="app-container">
      <Navigation />
      <div className="page">
        <header className="topbar">
          <div>
            <h1>Trips</h1>
            <p className="text-muted">Hi {user?.name}, manage your journeys.</p>
          </div>
        </header>

      <section className="card">
        <h3>Create a trip</h3>
        <form className="grid" onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Trip name"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            name="destination"
            placeholder="Destination"
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            required
          />
          <label>Start date</label>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            required
          />
          <label>End date</label>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            required
          />
          <button type="submit">Save trip</button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="grid-list">
        {loading && <p>Loading trips...</p>}
        {!loading && trips.length === 0 && <p>No trips yet. Create one above.</p>}
        {trips.map((trip) => (
          <article key={trip._id} className="card trip-card">
            <div>
              <h3>{trip.title}</h3>
              <p className="text-muted">
                {trip.destination} • {new Date(trip.startDate).toLocaleDateString()} -{" "}
                {new Date(trip.endDate).toLocaleDateString()}
              </p>
            </div>
            <div className="row">
              <Link className="btn-ghost" to={`/trips/${trip._id}`} style={{textDecoration: 'none'}}>
                Open
              </Link>
              <button className="danger" onClick={() => handleDelete(trip._id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>
      </div>
    </div>
  );
}

export default Dashboard;
