"use client";

import { useEffect, useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
} from "date-fns";
import Day from "./Day";
import Notes from "./Notes";

export default function Calendar() {
  const today = new Date();

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [note, setNote] = useState<string>("");

  const days = eachDayOfInterval({
    start: startOfMonth(today),
    end: endOfMonth(today),
  });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("calendar");
    if (saved) {
      const parsed = JSON.parse(saved);
      setStartDate(parsed.start ? new Date(parsed.start) : null);
      setEndDate(parsed.end ? new Date(parsed.end) : null);
      setNote(parsed.note || "");
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(
      "calendar",
      JSON.stringify({ start: startDate, end: endDate, note })
    );
  }, [startDate, endDate, note]);

  const handleClick = (day: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (day < startDate) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  return (
    <div className="calendar-card">
      {/* Hero */}
      <div
        className="hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
        }}
      >
        <div className="hero-overlay">
          <h2>{format(today, "yyyy")}</h2>
          <h3>{format(today, "MMMM")}</h3>
        </div>
      </div>

      <div className="content">
        {/* Calendar */}
        <div className="calendar">
          <div className="grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <strong key={d}>{d}</strong>
            ))}

            {days.map((day) => (
              <Day
                key={day.toISOString()}
                day={day}
                startDate={startDate}
                endDate={endDate}
                onClick={handleClick}
              />
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="notes">
          <Notes note={note} setNote={setNote} />
        </div>
      </div>
    </div>
  );
}