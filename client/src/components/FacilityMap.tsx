import { MapContainer, TileLayer, Marker, ZoomControl, LayersControl, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const TYPE_COLORS: Record<string, string> = {
  Hospital: '#ef4444',
  Clinic: '#3b82f6',
  Pharmacy: '#22c55e',
  'Dental Clinic': '#a855f7',
  'Eye Clinic': '#06b6d4',
  'Mental Health': '#6366f1',
  'Urgent Care': '#f97316',
  Rehabilitation: '#eab308',
  Pediatrics: '#ec4899',
};

const TYPE_EMOJI: Record<string, string> = {
  Hospital: '🏥',
  Clinic: '🩺',
  Pharmacy: '💊',
  'Dental Clinic': '🦷',
  'Eye Clinic': '👓',
  'Mental Health': '🧠',
  'Urgent Care': '🚨',
  Rehabilitation: '🏃',
  Pediatrics: '👶',
};

function createMarkerIcon(type: string) {
  const color = TYPE_COLORS[type] ?? '#6b7280';
  const emoji = TYPE_EMOJI[type] ?? '📍';
  const html = `
    <div style="display:flex;flex-direction:column;align-items:center;width:44px;">
      <div style="
        width:35px;height:35px;border-radius:50%;
        background:${color};
        border:2px solid white;
        box-shadow:0 3px 10px rgba(0,0,0,0.35);
        display:flex;align-items:center;justify-content:center;
        font-size:20px;line-height:1;
      ">${emoji}</div>
      <div style="
        width:0;height:0;
        border-left:6px solid transparent;
        border-right:6px solid transparent;
        border-top:8px solid ${color};
        margin-top:-1px;
      "></div>
    </div>`;
  return L.divIcon({
    html,
    className: '',
    iconSize: [44, 50],
    iconAnchor: [22, 50],
  });
}

export interface Facility {
  id: number;
  name: string;
  type: string;
  address: string;
  lat: number;
  lng: number;
  description?: string;
  phone?: string;
  website?: string;
  services?: string[];
  openHour?: string;
  closeHour?: string;
  photos?: string[];
  emergencyServices?: boolean;
}

function LocationPicker({ onPick }: { onPick: (coords: { lat: number; lng: number }) => void }) {
  useMapEvents({
    click(e) {
      onPick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

interface FacilityMapProps {
  facilities: Facility[];
  center?: [number, number];
  zoom?: number;
  pickingLocation?: boolean;
  onLocationPicked?: (coords: { lat: number; lng: number }) => void;
  onFacilityClick?: (facility: Facility) => void;
}

export default function FacilityMap({
  facilities,
  center = [35.6762, 139.6503],
  zoom = 12,
  pickingLocation = false,
  onLocationPicked,
  onFacilityClick,
}: FacilityMapProps) {
  return (
    <div className="absolute inset-0">
    <MapContainer
      center={center}
      zoom={zoom}
      className={`w-full h-full ${pickingLocation ? 'cursor-crosshair' : ''}`}
      scrollWheelZoom
      zoomControl={false}
    >
      {pickingLocation && onLocationPicked && (
        <LocationPicker onPick={onLocationPicked} />
      )}
        <ZoomControl position="topright" />
        <LayersControl position="bottomright">
          <LayersControl.BaseLayer checked name="Street">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Satellite">
            <TileLayer
              attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Light">
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Dark">
            <TileLayer
              attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
          </LayersControl.BaseLayer>
        </LayersControl>
      {facilities.map((f) => (
        <Marker
          key={f.id}
          position={[f.lat, f.lng]}
          icon={createMarkerIcon(f.type)}
          eventHandlers={{ click: () => onFacilityClick?.(f) }}
        />
      ))}
    </MapContainer>
    </div>
  );
}
