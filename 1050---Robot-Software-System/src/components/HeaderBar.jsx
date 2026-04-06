function HeaderBar({ unackedAlerts, clock }) {
  return (
    <div className="header">
      <div className="header-left">
        <span className="header-title">Mustang Fleet</span>
        <span className="header-divider" />
        <span className="header-sub">Western University - London, ON</span>
      </div>
      <div className="header-right">
        {unackedAlerts > 0 ? (
          <div className="alert-badge">
            <div className="alert-dot" />
            <span>
              {unackedAlerts} alert{unackedAlerts > 1 ? 's' : ''}
            </span>
          </div>
        ) : null}
        <span className="live-time">
          {clock} | <span className="live-indicator">Live</span>
        </span>
      </div>
    </div>
  )
}

export default HeaderBar
