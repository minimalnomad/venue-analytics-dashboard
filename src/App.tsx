import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthGuard from "./components/auth/AuthGuard";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import OverviewPage from "./components/dashboard/OverviewPage";
import CustomersPage from "./components/customers/CustomersPage";
import DealsPage from "./components/deals/DealsPage";

function App() {
  return (
    <BrowserRouter>
      <AuthGuard>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DashboardLayout>
      </AuthGuard>
    </BrowserRouter>
  );
}

export default App;
