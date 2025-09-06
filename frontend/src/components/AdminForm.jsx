import { useState } from "react";
import api from "../api";

export default function AdminForm({ fetchTrips }) {
  const [formData, setFormData] = useState({
    from: "", to: "", date: "", price: "", seats: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/trips", formData);
    setFormData({ from: "", to: "", date: "", price: "", seats: "" });
    fetchTrips();
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <input name="from" placeholder="From" value={formData.from} onChange={handleChange} required />
      <input name="to" placeholder="To" value={formData.to} onChange={handleChange} required />
      <input name="date" type="date" value={formData.date} onChange={handleChange} required />
      <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required />
      <input name="seats" type="number" placeholder="Seats" value={formData.seats} onChange={handleChange} required />
      <button type="submit">Add Trip</button>
    </form>
  );
}
