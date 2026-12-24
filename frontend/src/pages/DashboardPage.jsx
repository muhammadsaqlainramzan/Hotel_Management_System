import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarCheck2,
  CalendarDays,
  CircleHelp,
  DoorOpen,
  Gauge,
  House,
  RefreshCw,
  UserRound,
  UsersRound,
  Wallet,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import apiClient from '../services/api.js'

const metricIcons = {
  total_rooms: BedDouble,
  available_rooms: DoorOpen,
  occupied_rooms: House,
  reserved_rooms: CalendarCheck2,
  dirty_rooms: Activity,
  maintenance_rooms: CircleHelp,
  total_guests: UsersRound,
  today_check_ins: ArrowDownRight,
  today_check_outs: ArrowUpRight,
  pending_reservations: CalendarDays,
  total_employees: UserRound,
  today_attendance: UsersRound,
  monthly_revenue: Wallet,
  outstanding_payments: Wallet,
}

const analyticsGroups = [
  {
    title: 'Revenue & payments',
    keys: ['monthly_revenue', 'payment_methods', 'monthly_expenses', 'revenue_vs_expenses'],
  },
  {
    title: 'Reservations & occupancy',
    keys: ['monthly_bookings', 'room_occupancy', 'booking_sources', 'room_category_performance'],
  },
  {
    title: 'People & service',
    keys: ['staff_attendance'],
  },
]

function getOverviewError(requestError) {
  if (requestError.response?.status === 403) {
    return 'Your staff role does not have permission to view this dashboard.'
  }
  return 'Dashboard data could not be loaded. Confirm the Django API is running, the database is configured, and you are signed in.'
}

function DashboardPage() {
  const [overview, setOverview] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const loadOverview = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await apiClient.get('admin/dashboard/overview/')
      setOverview(data)
    } catch (requestError) {
      setError(getOverviewError(requestError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    apiClient.get('admin/dashboard/overview/')
      .then(({ data }) => {
        if (active) setOverview(data)
      })
      .catch((requestError) => {
        if (active) setError(getOverviewError(requestError))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const metrics = overview?.metrics || []
  const charts = overview?.charts || []
  const chartByKey = new Map(charts.map((chart) => [chart.key, chart]))

  return (
    <div className="dashboard-page">
      <div className="dashboard-page-heading">
        <div>
          <span className="admin-eyebrow">YOUR HOTEL, AT A GLANCE</span>
          <h1>Good to have you here.</h1>
          <p>Here’s the shape of the day at Velvet &amp; Stone.</p>
        </div>
        <button className="dashboard-refresh" disabled={loading} onClick={loadOverview} type="button">
          <RefreshCw aria-hidden="true" className={loading ? 'refresh-spinning' : ''} size={15} />
          Refresh
        </button>
      </div>

      <div className="dashboard-readiness-banner">
        <span className="readiness-icon"><Gauge aria-hidden="true" size={18} /></span>
        <div>
          <strong>{overview ? 'Your dashboard is connected.' : 'Getting your workspace ready.'}</strong>
          <p>
            {overview
              ? 'Employee totals below come from the staff database. Hotel room, booking, and finance records will populate as those modules are set up.'
              : 'Sign in with a staff account and connect the hotel API to load operational data.'}
          </p>
        </div>
        <span className="readiness-phase">PHASE 4 OF 11</span>
      </div>

      {error && (
        <div aria-live="polite" className="dashboard-error" role="alert">
          <CircleHelp aria-hidden="true" size={18} />
          <span>{error}</span>
          <button onClick={loadOverview} type="button">Try again</button>
        </div>
      )}

      {loading && !overview ? (
        <div aria-label="Loading dashboard data" className="dashboard-loading" role="status">
          <span className="loading-mark" />
          <span>Loading hotel data…</span>
        </div>
      ) : error && !overview ? (
        <div className="dashboard-error-state">
          <CircleHelp aria-hidden="true" size={23} />
          <strong>Dashboard data is unavailable.</strong>
          <p>Statistics and activity are hidden until the API returns authorized database results.</p>
        </div>
      ) : (
        <>
          <section aria-label="Hotel operations statistics" className="metrics-section">
            <div className="dashboard-section-heading">
              <div><h2>Today’s overview</h2><p>Current totals from connected hotel records</p></div>
              <span className="data-source-note">Live database · no demo data</span>
            </div>
            <div className="metric-grid">
              {metrics.map((metric) => {
                const Icon = metricIcons[metric.key] || CircleHelp
                const available = metric.status === 'available'
                return (
                  <article className={`metric-card${available ? ' metric-card--available' : ''}`} key={metric.key}>
                    <div className="metric-card-top">
                      <span className="metric-icon"><Icon aria-hidden="true" size={17} strokeWidth={1.7} /></span>
                      <span className={`metric-status${available ? ' metric-status--ready' : ''}`}>
                        <i />{available ? 'Live' : 'Not set up'}
                      </span>
                    </div>
                    <p className="metric-label">{metric.label}</p>
                    <strong className={`metric-value${available ? '' : ' metric-value--pending'}`}>
                      {available ? metric.value.toLocaleString() : '—'}
                    </strong>
                    <p className="metric-detail">{metric.detail}</p>
                  </article>
                )
              })}
            </div>
          </section>

          <section aria-label="Hotel analytics" className="analytics-section">
            <div className="dashboard-section-heading">
              <div><h2>Hotel performance</h2><p>Charts appear as hotel records become available</p></div>
              <span className="data-source-note">Real records only</span>
            </div>
            {analyticsGroups.map((group) => (
              <div className="analytics-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="analytics-grid">
                  {group.keys.map((key) => {
                    const chart = chartByKey.get(key)
                    return chart ? (
                      <article className="analytics-card" key={chart.key}>
                        <div className="analytics-card-heading">
                          <h4>{chart.title}</h4>
                          <span>Awaiting records</span>
                        </div>
                        <div className="analytics-empty">
                          <span className="analytics-empty-icon"><Activity aria-hidden="true" size={19} /></span>
                          <strong>No connected data yet</strong>
                          <p>{chart.detail}</p>
                        </div>
                      </article>
                    ) : null
                  })}
                </div>
              </div>
            ))}
          </section>

          <section aria-label="Recent staff activity" className="activity-section">
            <div className="dashboard-section-heading">
              <div><h2>Recent activity</h2><p>A clear trail of the latest hotel operations</p></div>
              <span className="data-source-note">Updates as work is recorded</span>
            </div>
            <div className="activity-empty">
              <span className="activity-empty-icon"><Activity aria-hidden="true" size={20} /></span>
              <strong>No activity recorded yet</strong>
              <p>{overview?.activity_detail || 'Recent activity will appear when hotel operations are implemented.'}</p>
            </div>
          </section>

          {overview?.generated_at && (
            <p className="dashboard-updated">
              Data checked {overview.generated_at.slice(0, 16).replace('T', ' ')} UTC
              <ArrowRight aria-hidden="true" size={13} />
            </p>
          )}
        </>
      )}
    </div>
  )
}

export default DashboardPage
