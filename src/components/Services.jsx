import { Link } from 'react-router-dom';

function Services() {

  const servicesList = [
    { id: '1', title: 'Аналитика' },
    { id: 'design', title: 'Дизайн интерфейсов' },
    { id: 'development', title: 'Веб-разработка' },
  ];

  return (
    <div>
      <h1>Наши услуги</h1>
      <ul>
        {servicesList.map(service => (
          <li key={service.id} style={{ marginBottom: '10px' }}>
            <Link to={`/services/${service.id}`}>{service.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Services;
