import baseline from '../../docs/phase4/baseline-metrics.json'
import after from '../../docs/phase4/after-metrics.json'

function pct(before: number, next: number) {
  if (!before) return '—'
  const diff = ((next - before) / before) * 100
  return `${diff > 0 ? '+' : ''}${diff.toFixed(1)}%`
}

const ROWS = [
  ['Critical CSS (`index-*.css`)', `${baseline.bundles.indexCssKB} KB`, `${after.bundles.indexCssKB} KB`, pct(baseline.bundles.indexCssKB, after.bundles.indexCssKB)],
  ['Desktop Treatments Scroll FPS', `${baseline.desktop.scrollTreatmentsMedian.fps}`, `${after.desktop.scrollTreatmentsMedian.fps}`, pct(baseline.desktop.scrollTreatmentsMedian.fps, after.desktop.scrollTreatmentsMedian.fps)],
  ['Desktop Treatments Dropped Frames', `${baseline.desktop.scrollTreatmentsMedian.dropped16Pct}%`, `${after.desktop.scrollTreatmentsMedian.dropped16Pct}%`, `${(after.desktop.scrollTreatmentsMedian.dropped16Pct - baseline.desktop.scrollTreatmentsMedian.dropped16Pct).toFixed(2)} pts`],
  ['Desktop Treatments p99 Frame', `${baseline.desktop.scrollTreatmentsMedian.p99Ms} ms`, `${after.desktop.scrollTreatmentsMedian.p99Ms} ms`, pct(baseline.desktop.scrollTreatmentsMedian.p99Ms, after.desktop.scrollTreatmentsMedian.p99Ms)],
  ['Desktop Entrance Layout Time', `${baseline.desktop.entranceMedian.layoutMs} ms`, `${after.desktop.entranceMedian.layoutMs} ms`, pct(baseline.desktop.entranceMedian.layoutMs, after.desktop.entranceMedian.layoutMs)],
  ['Desktop Entrance Style Recalc Time', `${baseline.desktop.entranceMedian.recalcStyleMs} ms`, `${after.desktop.entranceMedian.recalcStyleMs} ms`, pct(baseline.desktop.entranceMedian.recalcStyleMs, after.desktop.entranceMedian.recalcStyleMs)],
  ['Desktop Entrance Dropped (>18.5 ms)', `${baseline.desktop.entranceMedian.dropped16Pct}%`, `${after.desktop.entranceMedian.dropped16Pct}%`, `${(after.desktop.entranceMedian.dropped16Pct - baseline.desktop.entranceMedian.dropped16Pct).toFixed(2)} pts`],
  ['Mobile 4× CPU Entrance FPS', `${baseline.mobile4xCPU.entranceMedian.fps}`, `${after.mobile4xCPU.entranceMedian.fps}`, pct(baseline.mobile4xCPU.entranceMedian.fps, after.mobile4xCPU.entranceMedian.fps)],
  ['Mobile 4× CPU Entrance p95 Frame', `${baseline.mobile4xCPU.entranceMedian.p95Ms} ms`, `${after.mobile4xCPU.entranceMedian.p95Ms} ms`, pct(baseline.mobile4xCPU.entranceMedian.p95Ms, after.mobile4xCPU.entranceMedian.p95Ms)],
  ['Mobile 4× CPU Entrance Dropped (>35 ms)', `${baseline.mobile4xCPU.entranceMedian.dropped33Pct}%`, `${after.mobile4xCPU.entranceMedian.dropped33Pct}%`, `${(after.mobile4xCPU.entranceMedian.dropped33Pct - baseline.mobile4xCPU.entranceMedian.dropped33Pct).toFixed(2)} pts`],
  ['Mobile 4× CPU `/` LCP', `${baseline.mobile4xCPU.routes[0].lcpMs} ms`, `${after.mobile4xCPU.routes[0].lcpMs} ms`, pct(baseline.mobile4xCPU.routes[0].lcpMs, after.mobile4xCPU.routes[0].lcpMs)],
  ['Mobile 4× CPU `/` TBT', `${baseline.mobile4xCPU.routes[0].tbtMs} ms`, `${after.mobile4xCPU.routes[0].tbtMs} ms`, pct(baseline.mobile4xCPU.routes[0].tbtMs, after.mobile4xCPU.routes[0].tbtMs)],
  ['Mobile 4× CPU `/treatments` LCP', `${baseline.mobile4xCPU.routes[1].lcpMs} ms`, `${after.mobile4xCPU.routes[1].lcpMs} ms`, pct(baseline.mobile4xCPU.routes[1].lcpMs, after.mobile4xCPU.routes[1].lcpMs)],
  ['Mobile 4× CPU `/treatments` TBT', `${baseline.mobile4xCPU.routes[1].tbtMs} ms`, `${after.mobile4xCPU.routes[1].tbtMs} ms`, pct(baseline.mobile4xCPU.routes[1].tbtMs, after.mobile4xCPU.routes[1].tbtMs)],
]

export default function PerfReport() {
  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: '48px 24px 80px', fontFamily: '"DM Sans", system-ui, sans-serif', color: '#18211f' }}>
      <h1 style={{ fontSize: '2.2rem', letterSpacing: '-0.03em', marginBottom: 8 }}>
        PharmaRegen — Motion & Performance Report
      </h1>
      <p style={{ color: '#455856', marginBottom: 28 }}>
        Development-only report (returns <code>404</code> when <code>NODE_ENV=production</code>). Measured on Chromium {after.envInfo.chromiumVersion}, 3 trials per scenario, local laboratory environment (not real-device field data).
      </p>

      <section style={{ background: '#fff', border: '1px solid #d4cdc4', borderRadius: 18, padding: 20, marginBottom: 24, overflowX: 'auto' }}>
        <h2 style={{ marginTop: 0, fontSize: '1.2rem' }}>Before vs After — Production Build Benchmarks</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #d4cdc4', color: '#3a5964' }}>
              <th style={{ padding: '10px 8px' }}>Metric</th>
              <th style={{ padding: '10px 8px' }}>Before</th>
              <th style={{ padding: '10px 8px' }}>After</th>
              <th style={{ padding: '10px 8px' }}>Delta</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, b, a, d]) => (
              <tr key={label} style={{ borderBottom: '1px solid #ebe7e1' }}>
                <td style={{ padding: '10px 8px', fontWeight: 500 }}>{label}</td>
                <td style={{ padding: '10px 8px' }}>{b}</td>
                <td style={{ padding: '10px 8px', fontWeight: 600, color: '#1c4540' }}>{a}</td>
                <td style={{ padding: '10px 8px' }}>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #d4cdc4', borderRadius: 16, padding: 18 }}>
          <h3 style={{ marginTop: 0, fontSize: '1.05rem', color: '#1c4540' }}>Gradient Glitch Root Cause</h3>
          <p style={{ margin: 0, fontSize: 14, color: '#455856', lineHeight: 1.55 }}>
            Animated <code>@property --spread</code> inside a full-viewport 10-stop radial gradient repainted every frame. Now painted once statically and scaled via GPU <code>transform: scale3d()</code> from <code>50% 106%</code>.
          </p>
        </div>
        <div style={{ background: '#fff', border: '1px solid #d4cdc4', borderRadius: 16, padding: 18 }}>
          <h3 style={{ marginTop: 0, fontSize: '1.05rem', color: '#1c4540' }}>Logo Glitch Root Cause</h3>
          <p style={{ margin: 0, fontSize: 14, color: '#455856', lineHeight: 1.55 }}>
            Per-path SVG <code>filter: drop-shadow()</code> re-rasterised during transforms, navbar logo jittered under scale, and aborted entrances replayed. Fixed with geometricPrecision vectors, <code>view-transition-name: pr-navbar</code>, and proper <code>entrance.js</code> persistence.
          </p>
        </div>
      </section>
    </main>
  )
}
