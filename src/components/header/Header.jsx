import './Header.css'

function Header({ onMenuClick }) {
  return (
    <header className='headercss'>
      <div className="header-brand">
        <i className="material-icons header-menu-icon" onClick={onMenuClick} title="Toggle menu">
          menu
        </i>
        <div className="brand-copy">
          {/* <p className="brand-eyebrow">Workspace</p> */}
          <h1 className="brand-title">Progetto</h1>
        </div>
      </div>

      <div className="header-user">
        <div className="header-user__meta">
          <span className="header-user__role">Product Lead</span>
          <strong className="header-user__name">Emma Collins</strong>
        </div>
        <div className="header-avatar" aria-label="Emma Collins (online)">
          <img
            src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Emma Collins"
          />
          <span className="header-avatar__status" title="Online"></span>
        </div>
      </div>
    </header>
  )
}

export default Header
