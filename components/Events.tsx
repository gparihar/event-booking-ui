"use client";

import { useState } from "react";
import EventCard from "./EventCard";
import BookingModal from "./BookingModal";

const events = [
  {
    title: "Music Festival",
    date: "12 July 2026",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
  },
  {
    title: "Football Final",
    date: "20 July 2026",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0",
  },
  {
    title: "Movie Premiere",
    date: "28 July 2026",
    location: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
  },
];

const Events = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24">
      <div className="text-center mb-14">
        <h2 className="text-5xl font-bold">
          Featured Events
        </h2>

        <p className="text-gray-400 mt-4">
          Explore trending events happening near you
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <EventCard
            key={index}
            event={event}
            onBook={() => setIsOpen(true)}
          />
        ))}
      </div>

      <BookingModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </section>
  );
};

export default Events;