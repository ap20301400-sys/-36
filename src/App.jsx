import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './Home';
import { Services } from './Services';
import { ServiceDetail } from './ServiceDetail';
import { About } from './About';
import { NotFound } from './NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Главный маршрут-обертка с шапкой (Layout) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:serviceId" element={<ServiceDetail />} />
          <Route path="about" element={<About />} />
        </Route>
        
        {/* Страница 404 без общей шапки (согласно ТЗ, отображается отдельно) */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
