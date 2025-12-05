import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getTrip, getTripSummary } from "../api/trips";
import { listExpenses, addExpense, deleteExpense } from "../api/expenses";
import { listItems, addItem, deleteItem } from "../api/itinerary";
import { listPlaces, addPlace } from "../api/places";
import { listMedia, uploadMedia } from "../api/media";
import Navigation from "../components/Navigation";

const formatDate = (value) => new Date(value).toLocaleDateString();

function TripDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);
  const [summary, setSummary] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [itinerary, setItinerary] = useState([]);
  const [places, setPlaces] = useState([]);
  const [media, setMedia] = useState([]);
  const [error, setError] = useState("");

  const [expenseForm, setExpenseForm] = useState({
    trip: id,
    amount: "",
    category: "misc",
    currency: "USD",
    note: "",
  });
  const [itineraryForm, setItineraryForm] = useState({
    trip: id,
    title: "",
    day: "",
    time: "",
    location: "",
  });
  const [placeForm, setPlaceForm] = useState({
    trip: id,
    name: "",
    visitedAt: "",
    rating: "",
    notes: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [tripRes, expenseRes, itemRes, placeRes, mediaRes, sumRes] = await Promise.all([
          getTrip(id),
          listExpenses(id),
          listItems(id),
          listPlaces(id),
          listMedia(id),
          getTripSummary(id),
        ]);
        setTrip(tripRes.data);
        setExpenses(expenseRes.data);
        setItinerary(itemRes.data);
        setPlaces(placeRes.data);
        setMedia(mediaRes.data);
        setSummary(sumRes.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load trip");
      }
    };
    load();
  }, [id]);

  const handleExpense = async (e) => {
    e.preventDefault();
    const res = await addExpense(expenseForm);
    setExpenses((prev) => [res.data, ...prev]);
    setExpenseForm({ ...expenseForm, amount: "", note: "" });
  };

  const handleItinerary = async (e) => {
    e.preventDefault();
    const res = await addItem(itineraryForm);
    setItinerary((prev) => [...prev, res.data]);
    setItineraryForm({ trip: id, title: "", day: "", time: "", location: "" });
  };

  const handlePlace = async (e) => {
    e.preventDefault();
    const res = await addPlace(placeForm);
    setPlaces((prev) => [res.data, ...prev]);
    setPlaceForm({ trip: id, name: "", visitedAt: "", rating: "", notes: "" });
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    form.append("tripId", id);
    form.append("type", file.type.startsWith("image") ? "image" : "document");
    const res = await uploadMedia(form);
    setMedia((prev) => [res.data, ...prev]);
  };

  const removeExpense = async (expenseId) => {
    await deleteExpense(expenseId);
    setExpenses((prev) => prev.filter((e) => e._id !== expenseId));
  };

  const removeItem = async (itemId) => {
    await deleteItem(itemId);
    setItinerary((prev) => prev.filter((i) => i._id !== itemId));
  };

  if (error) {
    return (
      <div className="app-container">
        <Navigation />
        <div className="page">
          <p className="error">{error}</p>
          <button className="btn-ghost" onClick={() => navigate("/")}>
            Back to trips
          </button>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="app-container">
        <Navigation />
        <div className="page">
          <p>Loading trip...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navigation />
      <div className="page">
      <header className="topbar">
        <div>
          <Link to="/" className="btn-ghost" style={{textDecoration: 'none'}}>
            ← Back
          </Link>
          <h1>{trip.title}</h1>
          <p className="text-muted">
            {trip.destination} • {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
          </p>
        </div>
      </header>

      <section className="grid">
        <article className="card">
          <h3>Summary</h3>
          <p className="text-muted">Expenses by currency:</p>
          {summary?.expenses?.length ? (
            <ul>
              {summary.expenses.map((e) => (
                <li key={e._id}>
                  {e._id}: {e.total.toFixed(2)}
                </li>
              ))}
            </ul>
          ) : (
            <p>No expenses yet.</p>
          )}
          <p className="text-muted">Places visited: {summary?.placesCount || 0}</p>
        </article>

        <article className="card">
          <h3>Add expense</h3>
          <form className="grid" onSubmit={handleExpense}>
            <input
              type="number"
              step="0.01"
              placeholder="Amount"
              value={expenseForm.amount}
              onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
              required
            />
            <select
              value={expenseForm.category}
              onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
            >
              <option value="transport">Transport</option>
              <option value="food">Food</option>
              <option value="stay">Stay</option>
              <option value="activity">Activity</option>
              <option value="misc">Misc</option>
            </select>
            <input
              type="text"
              placeholder="Currency"
              value={expenseForm.currency}
              onChange={(e) => setExpenseForm({ ...expenseForm, currency: e.target.value })}
            />
            <input
              type="text"
              placeholder="Note"
              value={expenseForm.note}
              onChange={(e) => setExpenseForm({ ...expenseForm, note: e.target.value })}
            />
            <button type="submit">Add</button>
          </form>
        </article>
      </section>

      <section className="card">
        <div className="section-header">
          <h3>Expenses</h3>
        </div>
        <div className="list">
          {expenses.map((exp) => (
            <div key={exp._id} className="list-row">
              <div>
                <strong>
                  {exp.amount} {exp.currency}
                </strong>{" "}
                <span className="text-muted">{exp.category}</span>
                {exp.note && <div className="text-muted">{exp.note}</div>}
              </div>
              <button className="ghost" onClick={() => removeExpense(exp._id)}>
                Remove
              </button>
            </div>
          ))}
          {expenses.length === 0 && <p className="text-muted">No expenses yet.</p>}
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h3>Add itinerary item</h3>
          <form className="grid" onSubmit={handleItinerary}>
            <input
              placeholder="Title"
              value={itineraryForm.title}
              onChange={(e) => setItineraryForm({ ...itineraryForm, title: e.target.value })}
              required
            />
            <input
              type="date"
              value={itineraryForm.day}
              onChange={(e) => setItineraryForm({ ...itineraryForm, day: e.target.value })}
              required
            />
            <input
              type="time"
              value={itineraryForm.time}
              onChange={(e) => setItineraryForm({ ...itineraryForm, time: e.target.value })}
            />
            <input
              placeholder="Location"
              value={itineraryForm.location}
              onChange={(e) => setItineraryForm({ ...itineraryForm, location: e.target.value })}
            />
            <button type="submit">Add item</button>
          </form>
        </article>

        <article className="card">
          <h3>Add place</h3>
          <form className="grid" onSubmit={handlePlace}>
            <input
              placeholder="Name"
              value={placeForm.name}
              onChange={(e) => setPlaceForm({ ...placeForm, name: e.target.value })}
              required
            />
            <input
              type="date"
              value={placeForm.visitedAt}
              onChange={(e) => setPlaceForm({ ...placeForm, visitedAt: e.target.value })}
            />
            <input
              type="number"
              min="1"
              max="5"
              placeholder="Rating 1-5"
              value={placeForm.rating}
              onChange={(e) => setPlaceForm({ ...placeForm, rating: e.target.value })}
            />
            <input
              placeholder="Notes"
              value={placeForm.notes}
              onChange={(e) => setPlaceForm({ ...placeForm, notes: e.target.value })}
            />
            <button type="submit">Save place</button>
          </form>
        </article>
      </section>

      <section className="card">
        <div className="section-header">
          <h3>Itinerary</h3>
        </div>
        <div className="list">
          {itinerary.map((item) => (
            <div key={item._id} className="list-row">
              <div>
                <strong>{item.title}</strong>
                <div className="text-muted">
                  {formatDate(item.day)} {item.time && `• ${item.time}`} {item.location && `• ${item.location}`}
                </div>
              </div>
              <button className="ghost" onClick={() => removeItem(item._id)}>
                Remove
              </button>
            </div>
          ))}
          {itinerary.length === 0 && <p className="text-muted">No itinerary yet.</p>}
        </div>
      </section>

      <section className="card">
        <div className="section-header">
          <h3>Places visited</h3>
        </div>
        <div className="list">
          {places.map((p) => (
            <div key={p._id} className="list-row">
              <div>
                <strong>{p.name}</strong>
                <div className="text-muted">
                  {p.visitedAt ? formatDate(p.visitedAt) : "Date not set"}{" "}
                  {p.rating && `• Rating ${p.rating}`}
                </div>
                {p.notes && <div className="text-muted">{p.notes}</div>}
              </div>
            </div>
          ))}
          {places.length === 0 && <p className="text-muted">No places yet.</p>}
        </div>
      </section>

      <section className="card">
        <div className="section-header">
          <h3>Upload documents/photos</h3>
          <input type="file" onChange={handleUpload} />
        </div>
        <div className="media-grid">
          {media.map((m) => (
            <div key={m._id} className="media-card">
              {m.type === "image" ? (
                <img src={m.url} alt={m.title} />
              ) : (
                <a href={m.url} target="_blank" rel="noreferrer">
                  {m.title || "Document"}
                </a>
              )}
              <p className="text-muted">{m.type}</p>
            </div>
          ))}
          {media.length === 0 && <p className="text-muted">No uploads yet.</p>}
        </div>
      </section>
      </div>
    </div>
  );
}

export default TripDetail;

