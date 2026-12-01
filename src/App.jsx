import events from './events';

// Reusable EventCard component
function EventCard({ event }) {
  return (
    <article>
      <h2>{event.title}</h2>
      <p>{event.date} | {event.category}</p>
      <p>{event.description}</p>
    </article>
  );
}

// Main App component
function App() {
  return (
    <main>
      <h1>Community Information Hub</h1>

      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}

    </main>
  );
}

export default App;