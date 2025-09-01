import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const EventList = ({ events }) => {
  const { setEvents } = useContext(AppContext);

  // To remove events
  const handleDelete = id => {
    setEvents(events.filter(event => event.id !== id));
  };

  return (
    <ul>
      {events.map(event => (
        <li key={event.id}>
          <strong>{event.name}</strong> - {event.date} at {event.time}
          <br />
          {event.description} @ {event.location}
          <button onClick={() => handleDelete(event.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default EventList;
