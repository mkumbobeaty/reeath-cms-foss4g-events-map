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

interface FacilityCardProps {
  facility: Facility;
  onClick?: (f: Facility) => void;
}

export default function FacilityCard({ facility, onClick }: FacilityCardProps) {
  const badgeClass = TYPE_COLORS[facility.type] ?? 'bg-gray-100 text-gray-700';

  return (
    <button
      onClick={() => onClick?.(facility)}
      className="w-full text-left bg-white rounded-xl border border-gray-200 p-4 hover:border-primary-500 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-medium text-gray-800 leading-snug">{facility.name}</p>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${badgeClass}`}>
          {facility.type}
        </span>
      </div>
      <p className="text-xs text-gray-400 mt-1">{facility.address}</p>
    </button>
  );
}
