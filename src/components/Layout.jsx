import { NavLink, Outlet } from 'react-router-dom';

function Layout() {
  const setActiveStyle = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    color: isActive ? '#007bff' : '#333',
    marginRight: '15px',
    textDecoration: 'none'
  });

  return (
    <div>
      <header style={{ borderBottom: '1px solid #ccc', padding: '10px 20px' }}>
        <nav>
          <NavLink to="/" style={setActiveStyle}>Главная</NavLink>
          <NavLink to="/services" style={setActiveStyle}>Услуги</NavLink>
          <NavLink to="/about" style={setActiveStyle}>О компании</NavLink>
        </nav>
      </header>
      
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
