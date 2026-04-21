import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { PPCMSProvider } from './hooks/use-ppcms';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { Jobs } from './pages/Jobs';
import { JobDetail } from './pages/JobDetail';
import { Workers } from './pages/Workers';
import { Materials } from './pages/Materials';
import { Financials } from './pages/Financials';
import { QuotesInvoices } from './pages/QuotesInvoices';

function App() {
  return (
    <Router>
      <PPCMSProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/workers" element={<Workers />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/financials" element={<Financials />} />
            <Route path="/quotes-invoices" element={<QuotesInvoices />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
        <Toaster position="top-right" richColors />
      </PPCMSProvider>
    </Router>
  );
}

export default App;