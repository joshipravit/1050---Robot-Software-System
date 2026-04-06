function DispatchPanel({ onDispatch }) {
  return (
    <div className="card card-body">
      <div className="card-title dispatch-title">Dispatch</div>
      <button
        type="button"
        className="dispatch-btn"
        onClick={() => onDispatch('Deploy all idle robots')}
      >
        Deploy all idle robots
      </button>
      <button
        type="button"
        className="dispatch-btn danger"
        onClick={() => onDispatch('Recall fleet to depots')}
      >
        Recall fleet to depots
      </button>
      <button
        type="button"
        className="dispatch-btn"
        onClick={() => onDispatch('Refill salt reservoirs')}
      >
        Refill salt reservoirs
      </button>
      <button
        type="button"
        className="dispatch-btn"
        onClick={() => onDispatch('Run full diagnostics')}
      >
        Run full diagnostics
      </button>
    </div>
  )
}

export default DispatchPanel
