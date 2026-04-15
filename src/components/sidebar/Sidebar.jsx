import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar({ isOpen, onMenuClick }) {
  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', id: 'home', to: '/' },
    { icon: 'miscellaneous_services', label: 'Projects', id: 'Projects', to: '/Projects' },
    { icon: 'task', label: 'Tasks', id: 'Tasks', to: '/Tasks' },
    { icon: 'person', label: 'Users', id: 'docUsersuments', to: '/Users' },
    { icon: 'book', label: 'Reports', id: 'Reports', to: '/Reports' },
    // { icon: 'logout', label: ' Logout ', id: 'Logout', to: '/Logout' },

    // { icon: 'info', label: 'About', id: 'about', to: '/about' },
    // { icon: 'contact_support', label: 'Contact', id: 'contact', to: '/contact' },
  ]

  return (
    <div className={`sidebarcss ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <i className="material-icons" onClick={onMenuClick} style={{ cursor: 'pointer' }}>
          menu
        </i>
        <h4>Progetto</h4>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-list">
          {menuItems.map((item) => (
            <li key={item.id} className="sidebar-item">
              <NavLink
                to={item.to}
                className={   ({ isActive }) =>  `sidebar-link ${isActive ? 'active' : '' } ` }  title={item.label}>
                <i className="material-icons sidebar-icon">{item.icon}</i>
                <span className="sidebar-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <ul className="sidebar-list setbottom">
          <li className="sidebar-item"> <NavLink to='/Logout' className="sidebar-link">
                <i className="material-icons sidebar-icon">logout</i>
                <span className="sidebar-label">logout</span>
              </NavLink>
              </li>
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar
