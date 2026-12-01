import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h1>Task Manager</h1>
      <div className="links">
        <Link to="/">Главная</Link>
        <Link to="/stats">Статистика</Link>
      </div>
    </nav>
  )
}

export default Navbar;