import type { Conference } from './ConferenceMap';

interface ConferenceCardProps {
  conference: Conference;
  onClick?: (c: Conference) => void;
  onDelete?: (id: string) => void;
}

export default function ConferenceCard({ conference, onClick, onDelete }: ConferenceCardProps) {
  return (
    <div className="relative group w-full text-left bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-500 hover:shadow-md transition-all">
      <button className="w-full text-left" onClick={() => onClick?.(conference)}>
        <p className="font-medium text-gray-800 leading-snug truncate pr-6">{conference.title}</p>
        {(conference.city || conference.country || conference.date) && (
          <div className="flex items-center justify-between gap-2 mt-1">
            <p className="text-xs text-gray-400 truncate">
              {[conference.city, conference.country].filter(Boolean).join(', ')}
            </p>
            {conference.date && (
              <span className="text-xs text-gray-400 shrink-0">{conference.date}</span>
            )}
          </div>
        )}
        {conference.attendees && (
          <p className="text-xs text-gray-400 mt-0.5">{conference.attendees.toLocaleString()} attendees</p>
        )}
      </button>
      {onDelete && (
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(conference.id); }}
          className="absolute top-3 right-3 p-1 rounded-md text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      )}
    </div>
  );
}
