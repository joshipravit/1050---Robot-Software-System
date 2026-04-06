import BatteryBar from './BatteryBar'

function FleetList({ robots, statuses, selectedId, onSelect }) {
  return (
    <div className="card">
      <div className="card-header">Fleet</div>
      <div className="fleet-list">
        {robots.map((robot) => {
          const st = statuses[robot.status]
          const selected = robot.id === selectedId

          return (
            <div
              key={robot.id}
              className={`robot-row${selected ? ' selected' : ''}`}
              onClick={() =>
                onSelect((current) => (current === robot.id ? null : robot.id))
              }
            >
              <div
                className="robot-badge"
                style={{ borderColor: st.dot, color: st.dot }}
              >
                {robot.id.split('-')[1]}
              </div>
              <div className="robot-main">
                <div className="robot-name">{robot.name}</div>
                <div className="robot-zone">{robot.zone}</div>
              </div>
              <div className="robot-meta">
                <div className="status-pill" style={{ background: st.bg, color: st.text }}>
                  <div className="status-dot-sm" style={{ background: st.dot }} />
                  {st.label}
                </div>
                <BatteryBar pct={robot.battery} width={54} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default FleetList
