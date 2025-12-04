import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from '@/pages/Dashboard';
import Settings from '@/pages/Settings';
import StatusDigital from '@/pages/StatusDigital';
import StatusAnalog from '@/pages/StatusAnalog';
import AlarmPage from '@/pages/AlarmPage';
import TrendPage from '@/pages/TrendPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router basename="/DCA-RQ">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/status-digital" element={<StatusDigital />} />
          <Route path="/status-analog" element={<StatusAnalog />} />
          <Route path="/alarm" element={<AlarmPage />} />
          <Route path="/trend" element={<TrendPage />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
