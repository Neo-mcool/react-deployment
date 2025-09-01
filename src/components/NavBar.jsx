import { Link } from "react-router-dom";

export default function NavBar() { 
  return ( 
   <div className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <nav className="container-fluid">
        <ul className="nav nav-pills">
          <li className="nav-item">
            <Link to="/" className="nav-link">Registration</Link>
          </li>
          <li className="nav-item">
            <Link to="/login" className="nav-link">Login</Link>
          </li>
          <li className="nav-item">
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link to="/add" className="nav-link">Add Event</Link>
          </li>
          <li className="nav-item">
            <Link to="/help" className="nav-link">Help</Link>
          </li>
        </ul>
      </nav>
    </div>
  ); 
}