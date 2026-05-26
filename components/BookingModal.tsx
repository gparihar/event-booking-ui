"use client";

import toast from "react-hot-toast";

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const BookingModal = ({
  isOpen,
  onClose,
}: BookingModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">
            Book Ticket
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Ticket Booked Successfully!");
            onClose();
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
          />

          <select
            className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
          >
            <option>Select Event</option>
            <option>Music Festival</option>
            <option>Football Final</option>
            <option>Movie Premiere</option>
          </select>

          <input
            type="number"
            placeholder="Number of Tickets"
            className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-xl font-semibold"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;