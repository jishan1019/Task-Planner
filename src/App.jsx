import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PlannerProvider } from './context/PlannerContext';
import Layout from './components/Layout';
import PlannerPage from './pages/PlannerPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <PlannerProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<PlannerPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </PlannerProvider>
  );
}