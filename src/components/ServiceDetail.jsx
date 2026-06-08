import { useParams, Link } from 'react-router-dom';

function ServiceDetail() {
  const { serviceId } = useParams();

  return (
    <div>
      <h2>Детали услуги</h2>
      <p>Вы просматриваете услугу с ID: <strong>{serviceId}</strong></p>
      <Link to="/services">← Назад к списку услуг</Link>
    </div>
  );
}

export default ServiceDetail;