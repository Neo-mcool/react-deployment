import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import EventList from '../components/EventList';
import NavBar from '../components/NavBar'; // fixed header that is always visible

const Dashboard = () => {
  const { events } = useContext(AppContext);

  return (
    <div>
    <NavBar />
      <h2>Your Events</h2>
      <EventList events={events} />
    </div>
  );
};

export default Dashboard;
