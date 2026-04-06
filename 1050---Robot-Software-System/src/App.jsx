import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './App.css'
import HeaderBar from './components/HeaderBar'
import StatsRow from './components/StatsRow'
import RobotDetail from './components/RobotDetail'
import FleetList from './components/FleetList'
import AlertsPanel from './components/AlertsPanel'
import DispatchPanel from './components/DispatchPanel'
import {
  ALERT_COLORS,
  INITIAL_ALERTS,
  ROBOT_META,
  ROUTES,
  STEP,
  ST,
} from './data/fleetData'

function formatClock(date) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

function createInitialRobots() {
  return ROBOT_META.map((robot, index) => {
    const route = ROUTES[index]
    const maxProgress = Math.max(0, route.length - 1)
    const progress = Math.random() * maxProgress
    const segIdx = Math.min(route.length - 2, Math.floor(progress))
    const segT = progress - segIdx
    const a = route[segIdx]
    const b = route[segIdx + 1]

    return {
      ...robot,
      route,
      progress,
      direction: Math.random() < 0.5 ? 1 : -1,
      lat: a[0] + (b[0] - a[0]) * segT,
      lng: a[1] + (b[1] - a[1]) * segT,
    }
  })
}

function makeIcon(robot, isSelected) {
  const st = ST[robot.status]
  const num = robot.id.split('-')[1]
  const border = isSelected ? '#111' : st.dot
  const color = isSelected ? '#111' : st.dot
  const pulse =
    robot.status === 'active'
      ? `<div class="r-pulse" style="border-color:${st.dot}"></div>`
      : ''
  const errBadge =
    robot.status === 'error' ? '<div class="r-error-badge">!</div>' : ''

  return L.divIcon({
    className: '',
    html: `<div class="r-marker" style="border-color:${border};color:${color};${isSelected ? 'box-shadow:0 0 0 3px rgba(0,0,0,0.15)' : ''}">
      ${pulse}${num}${errBadge}
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

function App() {
  const mapContainerRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef({})
  const lastPanSelectionRef = useRef(null)

  const [robots, setRobots] = useState(createInitialRobots)
  const initialRobotsRef = useRef(robots)
  const [alerts, setAlerts] = useState(INITIAL_ALERTS)
  const [selectedId, setSelectedId] = useState(null)
  const [clock, setClock] = useState(() => formatClock(new Date()))

  const selectedRobot = useMemo(
    () => robots.find((robot) => robot.id === selectedId) ?? null,
    [robots, selectedId],
  )

  const activeCount = useMemo(
    () => robots.filter((robot) => robot.status === 'active').length,
    [robots],
  )
  const avgBattery = useMemo(
    () => Math.round(robots.reduce((sum, robot) => sum + robot.battery, 0) / robots.length),
    [robots],
  )
  const totalDeliveries = useMemo(
    () => robots.reduce((sum, robot) => sum + robot.deliveries, 0),
    [robots],
  )
  const unackedAlerts = useMemo(
    () => alerts.filter((alert) => !alert.ack).length,
    [alerts],
  )
  const footerDate = useMemo(
    () => `Simulation - ${new Date().toLocaleDateString()}`,
    [],
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(formatClock(new Date()))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const loop = window.setInterval(() => {
      setRobots((prev) =>
        prev.map((robot) => {
          const route = robot.route
          const maxProgress = route.length - 1

          if (maxProgress <= 0) {
            return robot
          }

          let progress = robot.progress + (STEP + Math.random() * 0.003) * robot.direction
          let direction = robot.direction

          if (progress >= maxProgress) {
            progress = maxProgress
            direction = -1
          } else if (progress <= 0) {
            progress = 0
            direction = 1
          }

          const segIdx = Math.min(route.length - 2, Math.floor(progress))
          const segT = progress - segIdx
          const a = route[segIdx]
          const b = route[segIdx + 1]
          const battery =
            robot.status === 'charging'
              ? Math.min(100, robot.battery + 0.18)
              : Math.max(5, robot.battery - 0.035)

          return {
            ...robot,
            progress,
            direction,
            lat: a[0] + (b[0] - a[0]) * segT,
            lng: a[1] + (b[1] - a[1]) * segT,
            battery,
          }
        }),
      )
    }, 160)

    return () => window.clearInterval(loop)
  }, [])

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return
    }

    const map = L.map(mapContainerRef.current, {
      center: [43.0096, -81.2736],
      zoom: 15,
      zoomControl: false,
    })

    mapRef.current = map

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20,
    }).addTo(map)

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    initialRobotsRef.current.forEach((robot) => {
      const line = L.polyline(robot.route, {
        color: ST[robot.status].dot,
        weight: 2.5,
        opacity: 0.3,
        dashArray: '5 6',
      }).addTo(map)
      void line

      const marker = L.marker([robot.lat, robot.lng], {
        icon: makeIcon(robot, false),
        zIndexOffset: 500,
      })
        .addTo(map)
        .on('click', () => {
          setSelectedId((current) => (current === robot.id ? null : robot.id))
        })

      markersRef.current[robot.id] = marker
    })

    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current = {}
    }
  }, [])

  useEffect(() => {
    robots.forEach((robot) => {
      const marker = markersRef.current[robot.id]
      if (!marker) {
        return
      }

      marker.setLatLng([robot.lat, robot.lng])
    })
  }, [robots])

  useEffect(() => {
    initialRobotsRef.current.forEach((robot) => {
      const marker = markersRef.current[robot.id]
      if (!marker) {
        return
      }

      marker.setIcon(makeIcon(robot, robot.id === selectedId))
    })
  }, [selectedId])

  useEffect(() => {
    if (!selectedId || !mapRef.current) {
      lastPanSelectionRef.current = null
      return
    }

    if (lastPanSelectionRef.current === selectedId) {
      return
    }

    const target = robots.find((robot) => robot.id === selectedId)
    if (target) {
      mapRef.current.panTo([target.lat, target.lng], { animate: true, duration: 0.5 })
      lastPanSelectionRef.current = selectedId
    }
  }, [selectedId, robots])

  function ackAlert(id) {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === id ? { ...alert, ack: true } : alert)),
    )
  }

  function dispatch(command) {
    window.alert(`Command issued: ${command}`)
  }

  return (
    <>
      <HeaderBar unackedAlerts={unackedAlerts} clock={clock} />

      <div className="container">
        <StatsRow
          activeCount={activeCount}
          robotsCount={robots.length}
          avgBattery={avgBattery}
          totalDeliveries={totalDeliveries}
        />

        <div className="main-grid">
          <div className="left-col">
            <div className="map-card">
              <div id="map" ref={mapContainerRef} />
            </div>
            <RobotDetail
              robot={selectedRobot}
              status={selectedRobot ? ST[selectedRobot.status] : null}
              onClose={() => setSelectedId(null)}
            />
          </div>

          <div className="right-col">
            <FleetList
              robots={robots}
              statuses={ST}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <AlertsPanel alerts={alerts} alertColors={ALERT_COLORS} onAck={ackAlert} />
            <DispatchPanel onDispatch={dispatch} />
          </div>
        </div>

        <div className="footer">
          <span>Mustang Fleet - Western University Lab 22</span>
          <span>{footerDate}</span>
        </div>
      </div>
    </>
  )
}

export default App
