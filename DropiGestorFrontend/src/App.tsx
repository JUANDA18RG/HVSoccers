import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Dashboard from "./app/dashboard/page";
import { Toaster } from "sonner";

export default function App() {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        richColors
        expand
        visibleToasts={3}
        closeButton
        theme="system"
      />
      <div className="min-h-screen overflow-hidden">
        <ProtectedRoute>
          <main className="container mx-auto py-6 px-4">
            <Dashboard />
          </main>
        </ProtectedRoute>
      </div>
    </AuthProvider>
  );
}
