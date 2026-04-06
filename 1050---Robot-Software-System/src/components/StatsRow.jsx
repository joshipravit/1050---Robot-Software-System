function StatsRow({ activeCount, robotsCount, avgBattery, totalDeliveries }) {
  return (
    <div className="stats-row">
      <div className="tile">
        <div className="tile-label">Active</div>
        <div className="tile-value tile-active">{activeCount}</div>
        <div className="tile-sub">of {robotsCount} robots</div>
      </div>
      <div className="tile">
        <div className="tile-label">Avg Battery</div>
        <div className="tile-value" style={{ color: avgBattery > 50 ? '#111' : '#ff9f0a' }}>
          {avgBattery}%
        </div>
        <div className="tile-sub">fleet average</div>
      </div>
      <div className="tile">
        <div className="tile-label">Cleared</div>
        <div className="tile-value">24.7 km</div>
        <div className="tile-sub">paths today</div>
      </div>
      <div className="tile">
        <div className="tile-label">Deliveries</div>
        <div className="tile-value">{totalDeliveries}</div>
        <div className="tile-sub">completed today</div>
      </div>
      <div className="tile">
        <div className="tile-label">Conditions</div>
        <div className="tile-value tile-cold">-8C</div>
        <div className="tile-sub">London ON - light snow</div>
      </div>
    </div>
  )
}

export default StatsRow
