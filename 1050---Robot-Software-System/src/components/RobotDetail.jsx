import PartIcon from './PartIcon'

const PART_DEFINITIONS = [
  {
    key: 'batteryModule',
    label: 'Battery Module',
    description: 'Main power module',
    type: 'battery',
  },
  {
    key: 'plow',
    label: 'Plow',
    description: 'Front snow plow blade',
    type: 'binary',
  },
  {
    key: 'saltDispenser',
    label: 'Salt Dispenser',
    description: 'Granular spreader system',
    type: 'salt',
  },
  {
    key: 'liquidSaltDispenser',
    label: 'Liquid Salt Dispenser',
    description: 'Brine anti-icing sprayer',
    type: 'liquid',
  },
  {
    key: 'brush',
    label: 'Brush',
    description: 'Rotary debris/snow brush',
    type: 'brush',
  },
  {
    key: 'trackWheels',
    label: 'Track Wheels',
    description: 'Primary drive traction',
    type: 'tracks',
  },
  {
    key: 'lcdScreen',
    label: 'LCD Screen',
    description: 'Operator diagnostics display',
    type: 'binary',
  },
]

function clampPct(value) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function getFillColor(pct) {
  if (pct >= 70) {
    return '#34c759'
  }

  if (pct >= 35) {
    return '#ff9f0a'
  }

  return '#ff3b30'
}

function AttachmentMeter({ pct, detail }) {
  const level = clampPct(pct)
  const fillColor = getFillColor(level)
  const bg = `linear-gradient(90deg, ${fillColor} ${level}%, #e5e7eb ${level}%)`

  return (
    <div className="attachment-meter" style={{ background: bg }}>
      <div className="attachment-meter-pct">{level}%</div>
      <div className="attachment-meter-sub">{detail}</div>
    </div>
  )
}

function attachmentRightInfo(type, data, robot) {
  if (!data) {
    return <div className="attachment-info-box missing">Missing</div>
  }

  if (type === 'salt') {
    return (
      <AttachmentMeter
        pct={data.remainingPct}
        detail={`${data.remainingKg}/${data.capacityKg} kg`}
      />
    )
  }

  if (type === 'liquid') {
    return (
      <AttachmentMeter
        pct={data.remainingPct}
        detail={`${data.remainingLitres}/${data.capacityLitres} L`}
      />
    )
  }

  if (type === 'battery') {
    return <AttachmentMeter pct={robot.battery} detail="Pack level" />
  }

  if (type === 'brush') {
    const rpm =
      data.speedRpm ?? Math.round((robot.status === 'active' ? robot.speed : 0) * 420)
    return (
      <div className="attachment-info-box">
        <div className="attachment-info-main">{rpm}</div>
        <div className="attachment-info-sub">RPM</div>
      </div>
    )
  }

  if (type === 'tracks') {
    const wheelSpeed = data.wheelSpeed ?? robot.speed
    return (
      <div className="attachment-info-box">
        <div className="attachment-info-main">{wheelSpeed.toFixed(1)}</div>
        <div className="attachment-info-sub">m/s wheel</div>
      </div>
    )
  }

  return <div className="attachment-info-box">Installed</div>
}

function RobotDetail({ robot, status, onClose }) {
  if (!robot) {
    return null
  }

  const attachments = robot.attachments ?? {}

  return (
    <div className="detail-card">
      <div className="detail-header">
        <div>
          <span className="detail-name">{robot.name}</span>
          <span className="detail-id">{robot.id}</span>
          <div className="detail-zone">{robot.zone}</div>
        </div>
        <button type="button" className="close-btn" onClick={onClose}>
          x
        </button>
      </div>

      <div
        className="detail-status-pill"
        style={{
          background: status.bg,
          color: status.text,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: status.dot,
          }}
        />
        {status.label}
        {robot.speed > 0 ? ` | ${robot.speed.toFixed(1)} m/s` : ''}
      </div>

      <div className="detail-task">{robot.task}</div>

      <div className="detail-kpi-row">
        <div className="detail-kpi-box">
          <div className="stat-label">Deliveries</div>
          <div className="stat-value">{robot.deliveries}</div>
        </div>
      </div>

      <div className="attachments-section">
        <div className="attachments-title">Modular Attachments</div>
        <div className="attachments-grid">
          {PART_DEFINITIONS.map((part) => {
            const raw = attachments[part.key]
            const installed = typeof raw === 'boolean' ? raw : raw?.installed !== false

            return (
              <div
                key={part.key}
                className={`attachment-row${installed ? '' : ' missing'}`}
              >
                <div className="attachment-main">
                  <div className="attachment-icon-wrap">
                    <PartIcon part={part.key} dimmed={!installed} />
                  </div>
                  <div>
                    <div className="attachment-name">{part.label}</div>
                    <div className="attachment-meta">
                      {installed ? part.description : 'Missing from current robot build'}
                    </div>
                  </div>
                </div>

                <div className="attachment-right">
                  {attachmentRightInfo(part.type, installed ? raw : null, robot)}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          className="action-btn"
          onClick={() => window.alert(`Recall -> ${robot.name}`)}
        >
          Recall
        </button>
        <button
          type="button"
          className="action-btn"
          onClick={() => window.alert(`Override -> ${robot.name}`)}
        >
          Override
        </button>
        <button
          type="button"
          className="action-btn danger"
          onClick={() => window.alert(`E-Stop -> ${robot.name}`)}
        >
          E-Stop
        </button>
      </div>
    </div>
  )
}

export default RobotDetail
