import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './Pages/Landing';
import Chat from './Pages/Chat';
import Login from './Pages/Login';
import EmployeeDashboard from './Pages/EmployeeDashboard';
import TicketDetails from './Pages/TicketDetails';
import NotFound from './Pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard & Employee Routes */}
        <Route path="/dashboard" element={<EmployeeDashboard />} />
        <Route path="/ticket/:id" element={<TicketDetails />} /> {/* Dynamic routing for specific tickets */}

        {/* Catch-all Fallback Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;