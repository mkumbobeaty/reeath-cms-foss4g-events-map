import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import type { Conference } from '@/components/ConferenceMap';

// ─── Plain API functions ──────────────────────────────────────────────────────

export async function createConference(fields: Record<string, unknown>): Promise<Conference> {
  const { data } = await axios.post<{ data: Conference }>('/api/conferences', { fields });
  return data.data;
}

// ─── useConferences hook ──────────────────────────────────────────────────────

export function useConferences() {
  const [data, setData] = useState<Conference[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    axios.get<Conference[]>('/api/conferences', { signal: controller.signal })
      .then(({ data: res }) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setError(axios.isAxiosError(err) ? err.message : (err as Error).message);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const [added, setAdded] = useState<Conference[]>([]);
  const [deleted, setDeleted] = useState<Set<string>>(new Set());
  const conferences = useMemo(
    () => [...(data ?? []), ...added].filter((c) => !deleted.has(c.id)),
    [data, added, deleted],
  );

  const countries = useMemo(() =>
    Array.from(new Set(conferences.map((c) => c.country).filter(Boolean) as string[])).sort(),
  [conferences]);

  const [search, setSearch] = useState('');
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailConference, setDetailConference] = useState<Conference | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pickingLocation, setPickingLocation] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number } | null>(null);

  const filtered = useMemo(() => conferences.filter((c) => {
    const matchCountry = !activeCountry || c.country === activeCountry;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      (c.title ?? '').toLowerCase().includes(q) ||
      (c.city?.toLowerCase().includes(q) ?? false) ||
      (c.country?.toLowerCase().includes(q) ?? false);
    return matchCountry && matchSearch;
  }), [conferences, search, activeCountry]);

  const selected = filtered.find((c) => c.id === selectedId) ?? null;
  const mapCenter: [number, number] = selected ? [selected.lat, selected.lng] : [20, 0];
  const mapZoom = selected ? 6 : 2;

  function toggleCountry(country: string) {
    setActiveCountry((prev) => (prev === country ? null : country));
  }

  function selectConference(c: Conference) {
    setSelectedId(c.id);
    setDetailConference(c);
  }

  async function deleteConference(id: string) {
    await axios.delete(`/api/conferences/${id}`);
    setDeleted((prev) => new Set(prev).add(id));
    setDetailConference(null);
  }

  return {
    loading, error, filtered,
    countries, activeCountry, toggleCountry,
    search, setSearch,
    mapCenter, mapZoom,
    detailConference, setDetailConference, selectConference, deleteConference,
    modalOpen, setModalOpen,
    closeModal: () => { setModalOpen(false); setPickingLocation(false); },
    addConference: (c: Conference) => setAdded((prev) => [...prev, c]),
    pickingLocation, setPickingLocation,
    pickedCoords,
    handleLocationPicked: (coords: { lat: number; lng: number }) => {
      setPickedCoords(coords);
      setPickingLocation(false);
    },
  };
}
