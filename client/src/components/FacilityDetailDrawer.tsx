import type { Facility } from './FacilityMap';

const TYPE_COLORS: Record<string, string> = {
  Hospital: 'bg-red-100 text-red-700',
  Clinic: 'bg-blue-100 text-blue-700',
  Pharmacy: 'bg-green-100 text-green-700',
  'Dental Clinic': 'bg-purple-100 text-purple-700',
  'Eye Clinic': 'bg-cyan-100 text-cyan-700',
  'Mental Health': 'bg-indigo-100 text-indigo-700',
  'Urgent Care': 'bg-orange-100 text-orange-700',
  Rehabilitation: 'bg-yellow-100 text-yellow-700',
  Pediatrics: 'bg-pink-100 text-pink-700',
};

interface Props {
  facility: Facility | null;
  onClose: () => void;
}

export default function FacilityDetailDrawer({ facility, onClose }: Props) {
  const open = facility !== null;
  const badgeClass = facility ? (TYPE_COLORS[facility.type] ?? 'bg-gray-100 text-gray-700') : '';

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[1500]" onClick={onClose} />

      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col pointer-events-auto">
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3 shrink-0">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base font-semibold text-gray-800 leading-snug">{facility.name}</h2>
                  {facility.emergencyServices && (
                    <span className="text-xs font-semibold bg-red-500 text-white px-2 py-0.5 rounded-full shrink-0">
                      24/7 Emergency
                    </span>
                  )}
                </div>
                <span className={`inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-full ${badgeClass}`}>
                  {facility.type}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

              {/* Description */}
              {facility.description && (
                <p className="text-sm text-gray-600 leading-relaxed">{facility.description}</p>
              )}

              {/* Photos */}
              {facility.photos && facility.photos.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {facility.photos.map((src, i) => (
                    <div key={i} className="aspect-square rounded-lg overflow-hidden">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              {/* Contact info */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Contact</h3>

                <div className="flex items-start gap-2.5 text-sm text-gray-700">
                  <svg className="w-4 h-4 mt-0.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{facility.address}</span>
                </div>

                {facility.phone && (
                  <div className="flex items-center gap-2.5 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${facility.phone}`} className="hover:text-primary-600 transition-colors">{facility.phone}</a>
                  </div>
                )}

                {facility.website && (
                  <div className="flex items-center gap-2.5 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                    </svg>
                    <a
                      href={facility.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary-600 transition-colors truncate"
                    >
                      {facility.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </section>

              {/* Hours */}
              {(facility.openHour || facility.closeHour) && (
                <section className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Operating Hours</h3>
                  <div className="flex items-center gap-2.5 text-sm text-gray-700">
                    <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{facility.openHour} – {facility.closeHour}</span>
                  </div>
                </section>
              )}

              {/* Services */}
              {facility.services && facility.services.length > 0 && (
                <section className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Services</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {facility.services.map(s => (
                      <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                        {s}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Location */}
              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Coordinates</h3>
                <p className="text-xs text-gray-400 font-mono">{facility.lat.toFixed(6)}, {facility.lng.toFixed(6)}</p>
              </section>

            </div>
        </div>
      </div>
    </>
  );
}
