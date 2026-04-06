function BatteryBar({ pct, width }) {
  const rounded = Math.round(pct)
  const color = rounded > 50 ? '#34c759' : rounded > 20 ? '#ff9f0a' : '#ff3b30'

  return (
    <div className="batt-wrap">
      <div className="batt-track" style={{ width }}>
        <div
          className="batt-fill"
          style={{ width: `${rounded}%`, background: color }}
        />
      </div>
      <span className="batt-pct" style={{ color }}>
        {rounded}%
      </span>
    </div>
  )
}

export default BatteryBar
