import NavBar from './NavBar'; // fixed header that is always visible

// Help feature
const Help = () => (
  <div>
  <NavBar />
    <h2>Help & Guidance</h2>
    <p>Welcome to EventPlanner! Here's how to use the app:</p>
    <ul>
      <li>Register with your name, email, username, and password.</li>
      <li>Login to access your dashboard.</li>
      <li>Add events with name, date, time, description, and location.</li>
      <li>Edit or delete events from your dashboard.</li>
      <li>Use the navigation bar to switch between sections.</li>
    </ul>
    <p>Tip: Keep event names short and use clear descriptions!</p>
  </div>
);

export default Help;
