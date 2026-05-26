type EventProps = {
  event: {
    title: string;
    date: string;
    location: string;
    image: string;
  };
  onBook: () => void;
};

const EventCard = ({
  event,
  onBook,
}: EventProps) => {
  return (
    <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-orange-500 transition duration-300 hover:-translate-y-2">
      <img
        src={event.image}
        alt={event.title}
        className="h-64 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-bold">
          {event.title}
        </h3>

        <p className="text-gray-400 mt-3">
          {event.date}
        </p>

        <p className="text-gray-500">
          {event.location}
        </p>

        <button
          onClick={onBook}
          className="mt-6 w-full bg-orange-500 hover:bg-orange-600 transition py-3 rounded-xl font-semibold"
        >
          Book Ticket
        </button>
      </div>
    </div>
  );
};

export default EventCard;