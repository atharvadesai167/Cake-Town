
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import { supabase } from "./supabaseClient";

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

// Check whether an admin is authenticated
function AdminRoute({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (mounted) {
        setSession(currentSession);
        setLoading(false);
      }
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (mounted) {
        setSession(error ? null : data.session);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8f0]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
          <p className="mt-4 text-sm text-[#8b4b2b]">
            Checking admin access...
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-orange-50/95">
      <Routes>
        {/* Customer Website */}
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />

        {/* Admin Login */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* Protected Admin Pages */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/cakes"
          element={
            <AdminRoute>
              <ManageCakes />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminRoute>
              <Orders />
            </AdminRoute>
          }
        />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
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
