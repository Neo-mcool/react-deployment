import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar'; // fixed header that is always visible

//Event Management
const EventForm = () => {
  const { setEvents, events } = useContext(AppContext);

  // details to be provided
  const [form, setForm] = useState({ name: '', date: '', time: '', description: '', location: '' });
  
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const newEvent = { ...form, id: Date.now() };
    setEvents([...events, newEvent]);
    navigate('/dashboard'); 
  };

  return (
    <>
    <NavBar />
    <form onSubmit={handleSubmit}>
      <h2>Add Event</h2>
      {['name', 'date', 'time', 'description', 'location'].map(field => (
        <input
          key={field}
          name={field}
          placeholder={field}
          value={form[field]}
          onChange={handleChange}
          required
        />
      ))}
      <button type="submit">Add Event</button>
    </form>
    </>
  );
};

export default EventForm;
