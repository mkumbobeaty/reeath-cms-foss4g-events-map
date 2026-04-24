import { useState, useMemo } from 'react';
import FacilityMap, { type Facility } from '@/components/FacilityMap';
import FacilityCard from '@/components/FacilityCard';
import AddFacilityModal from '@/components/AddFacilityModal';
import FacilityDetailDrawer from '@/components/FacilityDetailDrawer';

const SAMPLE_FACILITIES: Facility[] = [
  { id: 1, name: 'Tokyo General Hospital', type: 'Hospital', address: '1-1 Chiyoda, Tokyo', lat: 35.6895, lng: 139.6917 },
  { id: 2, name: 'Shinjuku Medical Clinic', type: 'Clinic', address: '2-5 Shinjuku, Tokyo', lat: 35.6896, lng: 139.7006 },
  { id: 3, name: 'Shibuya Pharmacy', type: 'Pharmacy', address: '10-3 Shibuya, Tokyo', lat: 35.6580, lng: 139.7016 },
  { id: 4, name: 'Roppongi Dental', type: 'Dental Clinic', address: '6-1 Roppongi, Tokyo', lat: 35.6628, lng: 139.7314 },
  { id: 5, name: 'Akihabara Clinic', type: 'Clinic', address: '4-2 Akihabara, Tokyo', lat: 35.7023, lng: 139.7745 },
  { id: 6, name: 'Ueno Central Hospital', type: 'Hospital', address: '7-20 Ueno, Tokyo', lat: 35.7089, lng: 139.7741 },
  { id: 7, name: 'Harajuku Eye Clinic', type: 'Eye Clinic', address: '3-8 Harajuku, Tokyo', lat: 35.6702, lng: 139.7027 },
  { id: 8, name: 'Ginza Mental Wellness Center', type: 'Mental Health', address: '5-2 Ginza, Tokyo', lat: 35.6717, lng: 139.7650 },
  { id: 9, name: 'Asakusa Urgent Care', type: 'Urgent Care', address: '2-11 Asakusa, Tokyo', lat: 35.7147, lng: 139.7967 },
  { id: 10, name: 'Ikebukuro Rehab Center', type: 'Rehabilitation', address: '1-14 Ikebukuro, Tokyo', lat: 35.7295, lng: 139.7109 },
  { id: 11, name: "Shimbashi Children's Clinic", type: 'Pediatrics', address: '4-6 Shimbashi, Tokyo', lat: 35.6665, lng: 139.7568 },
  { id: 12, name: 'Nakameguro Eye Care', type: 'Eye Clinic', address: '2-3 Nakameguro, Tokyo', lat: 35.6440, lng: 139.6987 },
  { id: 13, name: 'Koenji Mind & Body Clinic', type: 'Mental Health', address: '3-17 Koenji, Tokyo', lat: 35.7051, lng: 139.6494 },
  { id: 14, name: 'Nerima Pediatrics', type: 'Pediatrics', address: '6-9 Nerima, Tokyo', lat: 35.7356, lng: 139.6511 },
  { id: 15, name: 'Shinagawa Sports Rehab', type: 'Rehabilitation', address: '8-1 Shinagawa, Tokyo', lat: 35.6284, lng: 139.7387 },
];

const TYPES = ['All', 'Hospital', 'Clinic', 'Pharmacy', 'Dental Clinic', 'Eye Clinic', 'Mental Health', 'Urgent Care', 'Rehabilitation', 'Pediatrics'];

export default function Home() {
  const [facilities, setFacilities] = useState<Facility[]>(SAMPLE_FACILITIES);
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState('All');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailFacility, setDetailFacility] = useState<Facility | null>(null);
  const [pickingLocation, setPickingLocation] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number } | null>(null);

  const filtered = useMemo(
    () =>
      facilities.filter((f) => {
        const matchType = activeType === 'All' || f.type === activeType;
        const matchSearch =
          f.name.toLowerCase().includes(search.toLowerCase()) ||
          f.address.toLowerCase().includes(search.toLowerCase());
        return matchType && matchSearch;
      }),
    [facilities, search, activeType]
  );

  const selected = filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? null;
  const mapCenter: [number, number] = selected
    ? [selected.lat, selected.lng]
    : [35.6762, 139.6503];

  function handleLocationPicked(coords: { lat: number; lng: number }) {
    setPickedCoords(coords);
    setPickingLocation(false);
  }

  return (
    <div className="relative h-[calc(100vh-65px)]">
      {/* Pick-location hint banner */}
      {pickingLocation && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1100] bg-primary-600 text-white text-sm px-4 py-2 rounded-full shadow-lg pointer-events-none">
          Click anywhere on the map to set the location
        </div>
      )}

      {/* Map — full cover */}
      <FacilityMap
        facilities={filtered}
        center={mapCenter}
        zoom={selected ? 14 : 12}
        pickingLocation={pickingLocation}
        onLocationPicked={handleLocationPicked}
        onFacilityClick={(f) => { setSelectedId(f.id); setDetailFacility(f); }}
      />

      {/* Sidebar + Add button — floating overlay like Google Maps */}
      <div className="absolute top-4 left-4 bottom-4 z-[1000] flex items-start gap-2">
      <aside className="w-80 lg:w-96 h-full flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <input
            type="search"
            placeholder="Search facilities…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <div className="flex flex-wrap gap-1.5 mt-3">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setActiveType(t)}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                  activeType === t
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary-400'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No facilities found.</p>
          ) : (
            filtered.map((f) => (
              <FacilityCard
                key={f.id}
                facility={f}
                onClick={(fac) => { setSelectedId(fac.id); setDetailFacility(fac); }}
              />
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-gray-100 text-xs text-gray-400">
          {filtered.length} facilit{filtered.length === 1 ? 'y' : 'ies'} found
        </div>
      </aside>

      {/* Add facility button — sits to the right of the sidebar */}
      <button
        onClick={() => setModalOpen(true)}
        className="flex items-center gap-2 px-5 py-3 bg-primary-600 hover:bg-primary-700 active:scale-95 text-white rounded-full shadow-xl transition-all mb-0"
      >
        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
        <span className="text-sm font-semibold">Add Facility</span>
      </button>
      </div>

      <AddFacilityModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setPickingLocation(false); }}
        onAdd={(f) => setFacilities(prev => [...prev, f])}
        pickingLocation={pickingLocation}
        onPickLocation={() => setPickingLocation(true)}
        pickedCoords={pickedCoords}
      />

      <FacilityDetailDrawer
        facility={detailFacility}
        onClose={() => setDetailFacility(null)}
      />
    </div>
  );
}
