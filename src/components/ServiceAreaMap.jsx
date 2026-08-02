import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { serviceAreaLocations } from '../data/siteContent';

const pinIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      display:flex;align-items:center;justify-content:center;
      width:34px;height:34px;border-radius:9999px 9999px 9999px 2px;
      transform:rotate(45deg);
      background:linear-gradient(135deg,#0b4aa2,#17a34a);
      box-shadow:0 8px 20px rgba(8,33,63,0.35);
      border:2px solid white;
    ">
      <span style="transform:rotate(-45deg);width:10px;height:10px;border-radius:9999px;background:white;display:block;"></span>
    </div>
  `,
  iconSize: [34, 34],
  iconAnchor: [17, 32],
  popupAnchor: [0, -30],
});

export default function ServiceAreaMap({ height = 420, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.7rem] border border-slate-200 shadow-soft ${className}`}
      style={{ height }}
    >
      <MapContainer
        center={[44.05, -79.6]}
        zoom={6}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {serviceAreaLocations.map((area) => (
          <Marker key={area.name} position={[area.lat, area.lng]} icon={pinIcon}>
            <Popup>
              <span className="text-sm font-semibold text-slate-900">{area.name}</span>
              <br />
              <span className="text-xs text-slate-500">Free towing &middot; Same-day pickup</span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
