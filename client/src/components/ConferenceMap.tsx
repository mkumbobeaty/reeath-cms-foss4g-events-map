import { MapContainer, TileLayer, Marker, ZoomControl, LayersControl, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function createMarkerIcon() {
  const html = `
    <div style="display:flex;flex-direction:column;align-items:center;width:26px;">
      <div style="
        width:22px;height:22px;border-radius:50%;
        background:#2563eb;
        border:2px solid white;
        box-shadow:0 2px 6px rgba(0,0,0,0.3);
        display:flex;align-items:center;justify-content:center;
        font-size:12px;line-height:1;
      ">🌍</div>
      <div style="
        width:0;height:0;
        border-left:4px solid transparent;
        border-right:4px solid transparent;
        border-top:5px solid #2563eb;
        margin-top:-1px;
      "></div>
    </div>`;
  return L.divIcon({ html, className: '', iconSize: [26, 30], iconAnchor: [13, 30] });
}

const MARKER_ICON = createMarkerIcon();

export interface Conference {
  id: string;
  title: string;
  lat: number;
  lng: number;
  about?: string;
  date?: string;
  country?: string;
  city?: string;
  attendees?: number;
  website?: string;
}

function LocationPicker({ onPick }: { onPick: (coords: { lat: number; lng: number }) => void }) {
  useMapEvents({
    click(e) {
      onPick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

interface ConferenceMapProps {
  conferences: Conference[];
  center?: [number, number];
  zoom?: number;
  pickingLocation?: boolean;
  onLocationPicked?: (coords: { lat: number; lng: number }) => void;
  onConferenceClick?: (conference: Conference) => void;
}

export default function ConferenceMap({
  conferences,
  center = [20, 0],
  zoom = 2,
  pickingLocation = false,
  onLocationPicked,
  onConferenceClick,
}: ConferenceMapProps) {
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
              attribution='Tiles &copy; Esri'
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
        {conferences.map((c) => (
          <Marker
            key={c.id}
            position={[c.lat, c.lng]}
            icon={MARKER_ICON}
            eventHandlers={{ click: () => onConferenceClick?.(c) }}
          />
        ))}
      </MapContainer>
    </div>
  );
}
