
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Customer pages
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";

// Customer components
import FloatingContact from "./components/FloatingContact";
import Credits from "./components/Credits";
import ClickSpark from "./components/ClickSpark";

// Admin pages
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import ManageCakes from "./admin/pages/ManageCakes";
import Orders from "./admin/pages/Orders";

function AppContent() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-orange-50/95 overflow-hidden">

      <Routes>

        {/* Customer Website */}
        <Route path="/" element={<Home />} />

        <Route path="/gallery" element={<Gallery />} />

        {/* Admin Login */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        {/* Manage Cakes */}
        <Route
          path="/admin/cakes"
          element={<ManageCakes />}
        />

        {/* Orders */}
        <Route
          path="/admin/orders"
          element={<Orders />}
        />

      </Routes>

      {/* Customer Website Components */}
      {!isAdmin && (
        <>
          <FloatingContact />
          <Credits />
        </>
      )}

    </div>
  );
}

function App() {
  return (
    <ClickSpark
      sparkColor="#f97316"
      sparkSize={12}
      sparkRadius={25}
      sparkCount={10}
      duration={500}
    >
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ClickSpark>
  );
}

export default App;
