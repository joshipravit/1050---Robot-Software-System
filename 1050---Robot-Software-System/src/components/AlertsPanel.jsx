function AlertsPanel({ alerts, alertColors, onAck }) {
  return (
    <div className="card card-body">
      <div className="card-title">Alerts</div>
      <div>
        {alerts.length > 0 ? (
          alerts.map((alert) => {
            const color = alertColors[alert.type]

            return (
              <div key={alert.id} className={`alert-item${alert.ack ? ' acked' : ''}`}>
                <div className="alert-color-dot" style={{ background: color }} />
                <div className="alert-main">
                  <div className="alert-robot" style={{ color }}>
                    {alert.robot} | {alert.time}
                  </div>
                  <div className="alert-msg">{alert.msg}</div>
                </div>
                {!alert.ack ? (
                  <button
                    type="button"
                    className="ack-btn"
                    onClick={() => onAck(alert.id)}
                  >
                    Ack
                  </button>
                ) : null}
              </div>
            )
          })
        ) : (
          <p className="all-clear">All clear.</p>
        )}

        {alerts.length > 0 && alerts.every((alert) => alert.ack) ? (
          <p className="all-clear">All clear.</p>
        ) : null}
      </div>
    </div>
  )
}

export default AlertsPanel
