import ConferenceMap from '@/components/ConferenceMap';
import ConferenceCard from '@/components/ConferenceCard';
import AddConferenceModal from '@/components/AddConferenceModal';
import ConferenceDetailDrawer from '@/components/ConferenceDetailDrawer';
import { useConferences } from '@/services/api';

export default function Home() {
  const {
    loading, error, filtered, countries,
    mapCenter, mapZoom,
    search, setSearch,
    detailConference, setDetailConference, selectConference, deleteConference,
    modalOpen, setModalOpen, closeModal, addConference,
    pickingLocation, setPickingLocation, pickedCoords, handleLocationPicked,
  } = useConferences();

  return (
    <div className="relative h-[calc(100vh-65px)]">
      {/* Pick-location hint */}
      {pickingLocation && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1100] bg-blue-600 text-white text-sm px-4 py-2 rounded-full shadow-lg pointer-events-none">
          Click anywhere on the map to set the location
        </div>
      )}

      {/* Loading overlay — map visible underneath */}
      {loading && (
        <div className="absolute inset-0 z-[1200] bg-white/40 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none">
          <div className="bg-white rounded-2xl shadow-xl px-8 py-6 flex flex-col items-center gap-3">
            <svg className="w-10 h-10 animate-spin text-blue-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            <p className="text-sm font-medium text-gray-600">Loading conferences…</p>
          </div>
        </div>
      )}

      {/* Error overlay */}
      {error && (
        <div className="absolute inset-0 z-[1200] flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-2 bg-white rounded-2xl shadow-xl px-8 py-6 max-w-sm text-center">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
            <p className="text-sm font-semibold text-gray-800">Failed to load conferences</p>
            <p className="text-xs text-gray-500">{error}</p>
          </div>
        </div>
      )}

      {/* Map */}
      <ConferenceMap
        conferences={filtered}
        center={mapCenter}
        zoom={mapZoom}
        pickingLocation={pickingLocation}
        onLocationPicked={handleLocationPicked}
        onConferenceClick={selectConference}
      />

      {/* Sidebar + Add button */}
      <div className="absolute top-4 left-4 bottom-4 z-[1000] flex items-start gap-2">
        <aside className="w-80 lg:w-96 h-full flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <input
              type="search"
              placeholder="Search conferences…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filtered.length === 0 && !loading ? (
              <p className="text-sm text-gray-400 text-center py-8">No conferences found.</p>
            ) : (
              filtered.map((c) => (
                <ConferenceCard key={c.id} conference={c} onClick={selectConference} onDelete={deleteConference} />
              ))
            )}
          </div>

          <div className="px-4 py-2 border-t border-gray-100 text-xs text-gray-400">
            {filtered.length} conference{filtered.length !== 1 ? 's' : ''} found
          </div>
        </aside>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-full shadow-xl transition-all"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          <span className="text-sm font-semibold">Add Conference</span>
        </button>
      </div>

      <AddConferenceModal
        open={modalOpen}
        onClose={closeModal}
        onAdd={addConference}
        pickingLocation={pickingLocation}
        onPickLocation={() => setPickingLocation(true)}
        pickedCoords={pickedCoords}
        countries={countries}
      />

      <ConferenceDetailDrawer
        conference={detailConference}
        onClose={() => setDetailConference(null)}
      />
    </div>
  );
}
