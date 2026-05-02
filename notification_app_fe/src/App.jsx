import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { testTopNotifications } from "./utils/priorityNotifications";

function App() {
  useEffect(() => {
    // 🔴 Run Stage 1 logic once when app loads
    testTopNotifications();
  }, []);

  return (
    <div className="app-shell">
      <Header />
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;

