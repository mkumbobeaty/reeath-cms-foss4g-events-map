import type { Conference } from './ConferenceMap';

interface Props {
  conference: Conference | null;
  onClose: () => void;
}

export default function ConferenceDetailDrawer({ conference, onClose }: Props) {
  if (!conference) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[1500]" onClick={onClose} />

      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[85vh] flex flex-col pointer-events-auto">

          {/* Header — title + close */}
          <div className="px-5 py-2 border-b border-gray-100 flex items-start justify-between gap-3 shrink-0">
            <h2 className="text-lg font-semibold text-gray-900 leading-snug min-w-0">{conference.title}</h2>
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
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">

            {/* Meta row — left: location + coords · right: date + attendees */}
            <div className="flex items-start justify-between gap-4 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</p>
                {(conference.city || conference.country) && (
                  <p className="text-sm text-gray-700 font-medium">
                    {[conference.city, conference.country].filter(Boolean).join(', ')}
                  </p>
                )}
                <p className="text-xs text-gray-400 font-mono">
                  {conference.lat.toFixed(6)}, {conference.lng.toFixed(6)}
                </p>
              </div>
              <div className="text-right space-y-1 shrink-0">
                {conference.date && (
                  <>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Date Conducted</p>
                    <p className="text-sm text-gray-700">{conference.date}</p>
                  </>
                )}
                {conference.attendees && (
                  <p className="text-xs text-gray-400 mt-2">{conference.attendees.toLocaleString()} attendees</p>
                )}
              </div>
            </div>

            {/* About */}
            {conference.about && (
              <p className="text-sm text-gray-600 leading-relaxed">{conference.about}</p>
            )}

            {/* Website */}
            {conference.website && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                </svg>
                <a href={conference.website} target="_blank" rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors truncate">
                  {conference.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}
