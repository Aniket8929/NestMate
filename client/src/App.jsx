import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RoomListing from './pages/RoomListing';
import RoomDetail from './pages/RoomDetail';
import OwnerDashboard from './pages/OwnerDashboard';
import AddRoom from './pages/AddRoom';
import EditRoom from './pages/EditRoom';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/rooms" element={<RoomListing />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="owner">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rooms/add"
          element={
            <ProtectedRoute role="owner">
              <AddRoom />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rooms/edit/:id"
          element={
            <ProtectedRoute role="owner">
              <EditRoom />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;
