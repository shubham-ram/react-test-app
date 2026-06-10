import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./BookingForm.module.css";

const LOCATIONS = [
  { id: 1, name: "Goa", emoji: "🏖️" },
  { id: 2, name: "Manali", emoji: "🏔️" },
  { id: 3, name: "Jaipur", emoji: "🏰" },
  { id: 4, name: "Kerala", emoji: "🌴" },
  { id: 5, name: "Udaipur", emoji: "🏛️" },
  { id: 6, name: "Shimla", emoji: "🌲" },
  { id: 7, name: "Rishikesh", emoji: "🧘" },
  { id: 8, name: "Ooty", emoji: "☕" },
];

const BookingForm = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location || !checkIn || !checkOut) return;

    const selectedLocation = LOCATIONS.find((l) => l.name === location);
    navigate("/q2/checkout", {
      state: {
        location: selectedLocation,
        checkIn,
        checkOut,
      },
    });
  };

  const isValid = location && checkIn && checkOut && checkOut >= checkIn;

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="booking-location" className={styles.label}>
          📍 Location
        </label>
        <select
          id="booking-location"
          className={styles.select}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">Select a destination</option>
          {LOCATIONS.map((loc) => (
            <option key={loc.id} value={loc.name}>
              {loc.emoji} {loc.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.dateRow}>
        <div className={styles.field}>
          <label htmlFor="booking-checkin" className={styles.label}>
            📅 Check-in
          </label>
          <input
            id="booking-checkin"
            type="date"
            className={styles.dateInput}
            value={checkIn}
            min={today}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="booking-checkout" className={styles.label}>
            📅 Check-out
          </label>
          <input
            id="booking-checkout"
            type="date"
            className={styles.dateInput}
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={!isValid}
      >
        Book Now →
      </button>
    </form>
  );
};

export default BookingForm;
