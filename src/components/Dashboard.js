import React, { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { trainers, categories, bookings } from "../data";
import "./Dashboard.css";

const Dashboard = () => {
  const [bookingList, setBookingList] = useState([...bookings]);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [filter, setFilter] = useState("");

  // Open calendar for booking
  const handleBookingClick = (trainer) => {
    setSelectedTrainer(trainer);
    setSelectedDate(new Date());
    setShowCalendar(true);
  };

  // Confirm booking
  const confirmBooking = () => {
    const dateStr = selectedDate.toLocaleDateString();

    // Prevent duplicate booking for same trainer & date
    const isBooked = bookings.find(
      b => b.trainerId === selectedTrainer.id && b.date === dateStr
    );

    if (isBooked) {
      alert("Trainer already booked on this date!");
      return;
    }

    const newBooking = {
      trainerId: selectedTrainer.id,
      trainerName: selectedTrainer.name,
      category: categories.find(c => c.id === selectedTrainer.categoryId)?.name,
      date: dateStr,
      fee: 50,
      status: "Upcoming"
    };

    bookings.push(newBooking);
    setBookingList([...bookings]); // Update state from bookings array
    setShowCalendar(false);
    alert(`Booked ${selectedTrainer.name} on ${dateStr} for $${newBooking.fee}`);
  };

  const totalFees = bookingList.reduce((sum, b) => sum + b.fee, 0);

  const filteredTrainers = filter
    ? trainers.filter(t => t.categoryId === parseInt(filter))
    : trainers;

  // Check trainer status for today
  const getTrainerStatus = (trainer) => {
    const todayStr = new Date().toLocaleDateString();
    const bookedToday = bookings.find(b => b.trainerId === trainer.id && b.date === todayStr);
    return bookedToday ? "Busy" : "Available";
  };

  return (
    <div className="dashboard-container">
      <h1 className="gym-name">💪 PowerGym</h1>

      {/* Filter */}
      <div className="filter-box">
        <label>Filter by Type:</label>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Trainers */}
      <div className="trainer-grid">
        {filteredTrainers.map(trainer => {
          const status = getTrainerStatus(trainer);

          return (
            <div key={trainer.id} className="trainer-card">
              <img src={trainer.image} alt={trainer.name} className="trainer-image"/>
              <h2>{trainer.name}</h2>
              <p className="category">{categories.find(c => c.id === trainer.categoryId)?.name}</p>
              <p className={`status ${status.toLowerCase()}`}>{status}</p>
              <p className="fee">Fee: $50/month</p>
              <button
                disabled={status !== "Available"}
                onClick={() => handleBookingClick(trainer)}
              >
                {status === "Available" ? "Book Training" : "Not Available"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Calendar Modal */}
      {showCalendar && (
        <div className="calendar-overlay">
          <div className="calendar-box">
            <h2>Select Date for {selectedTrainer.name}</h2>
            <Calendar onChange={setSelectedDate} value={selectedDate} minDate={new Date()}/>
            <div className="calendar-buttons">
              <button onClick={confirmBooking}>Confirm Booking</button>
              <button onClick={() => setShowCalendar(false)} className="cancel-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Booking List */}
      <h2 style={{marginTop:"40px", textAlign:"center"}}>My Bookings</h2>
      <div className="booking-list">
        {bookingList.length === 0 && <p style={{textAlign:"center"}}>No bookings yet.</p>}
        {bookingList.map((b) => {
          const statusClass = new Date(b.date) < new Date() ? "overdue" : "upcoming";
          return (
            <div key={b.trainerId + b.date} className={`booking-card ${statusClass}`}>
              <p><strong>Trainer:</strong> {b.trainerName}</p>
              <p><strong>Category:</strong> {b.category}</p>
              <p><strong>Date:</strong> {b.date}</p>
              <p><strong>Fee:</strong> ${b.fee}</p>
              <p><strong>Status:</strong> {b.status}</p>
            </div>
          );
        })}
      </div>

      <h3 style={{textAlign:"center", marginTop:"20px"}}>Total Fees: ${totalFees}</h3>
    </div>
  );
};

export default Dashboard;
