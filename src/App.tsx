import AuthGuard from "./components/auth/AuthGuard";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import OverviewPage from "./components/dashboard/OverviewPage";

function App() {
  return (
    <AuthGuard>
      <DashboardLayout>
        <OverviewPage />
      </DashboardLayout>
    </AuthGuard>
  );
}

export default App;
