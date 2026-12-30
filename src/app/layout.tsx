import './alerts.css'
import 'leaflet/dist/leaflet.css'
import '../../design/layouts.css'
import '../../design/map.css'
import './style.css'
import './timeline.css'
import './home.css'
export const metadata = {
  title: 'Daybreak · National park guides',
  description:
    'Illustrated national park guides with day-by-day plans, maps and current park alerts. Free, with no sign-in.',
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
import './access.css'
