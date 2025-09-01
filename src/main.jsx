import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppProvider } from './context/AppContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.css';


/* import the components */
import EventForm from './components/EventForm';
import Help from './components/Help';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import RegistrationForm from './pages/Register';

/* browser router that routes to the components */
const router = createBrowserRouter([
  { 
    path: "/", 
    element: <RegistrationForm />, 
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/add", 
    element: <EventForm />, 
  }, 
  { 
    path: "/help", 
    element: <Help />, 
  },
  {
    path:"/dashboard",
    element: <Dashboard />,
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
)
