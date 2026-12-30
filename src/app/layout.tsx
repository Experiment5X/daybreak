import './alerts.css'
import 'leaflet/dist/leaflet.css'
import '../../design/layouts.css'
import '../../design/map.css'
import './style.css'
import './timeline.css'
export const metadata = { title: 'Parkside · National park guides' }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
import './access.css'
