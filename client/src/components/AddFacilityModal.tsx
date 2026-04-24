import { useState, useRef, useEffect } from 'react';
import type { Facility } from './FacilityMap';

const FACILITY_TYPES = [
  'Hospital', 'Clinic', 'Pharmacy', 'Dental Clinic',
  'Eye Clinic', 'Mental Health', 'Urgent Care', 'Rehabilitation', 'Pediatrics',
];

const SERVICES_OPTIONS = [
  'Emergency Care', 'General Practice', 'Surgery', 'Pediatrics',
  'Cardiology', 'Dermatology', 'Orthopedics', 'Radiology / Imaging',
  'Laboratory / Diagnostics', 'Pharmacy', 'Mental Health / Counseling',
  'Gynecology & Obstetrics', 'Neurology', 'Oncology', 'Physiotherapy',
  'Ophthalmology', 'Dental Care', 'Vaccination', 'Intensive Care (ICU)',
  'Nutrition & Dietetics',
];

interface FormState {
  name: string;
  type: string;
  description: string;
  address: string;
  phone: string;
  website: string;
  services: string[];
  openHour: string;
  closeHour: string;
  lat: string;
  lng: string;
  emergencyServices: boolean;
  photos: File[];
}

const EMPTY: FormState = {
  name: '',
  type: 'Clinic',
  description: '',
  address: '',
  phone: '',
  website: '',
  services: [],
  openHour: '08:00',
  closeHour: '17:00',
  lat: '',
  lng: '',
  emergencyServices: false,
  photos: [],
};

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (facility: Facility) => void;
  pickingLocation: boolean;
  onPickLocation: () => void;
  pickedCoords: { lat: number; lng: number } | null;
}

export default function AddFacilityModal({
  open, onClose, onAdd, pickingLocation, onPickLocation, pickedCoords,
}: Props) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const [servicesOpen, setServicesOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (pickedCoords) {
      setForm(f => ({
        ...f,
        lat: pickedCoords.lat.toFixed(6),
        lng: pickedCoords.lng.toFixed(6),
      }));
    }
  }, [pickedCoords]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm(f => ({ ...f, [key]: value }));
  }

  function toggleService(s: string) {
    setForm(f => ({
      ...f,
      services: f.services.includes(s)
        ? f.services.filter(x => x !== s)
        : [...f.services, s],
    }));
  }

  function handlePhotos(files: FileList | null) {
    if (!files) return;
    const arr = Array.from(files);
    setForm(f => ({ ...f, photos: [...f.photos, ...arr] }));
    arr.forEach(file => {
      setPhotoPreviews(p => [...p, URL.createObjectURL(file)]);
    });
  }

  function removePhoto(i: number) {
    setForm(f => ({ ...f, photos: f.photos.filter((_, idx) => idx !== i) }));
    setPhotoPreviews(p => p.filter((_, idx) => idx !== i));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.address || !form.lat || !form.lng) return;
    onAdd({
      id: Date.now(),
      name: form.name,
      type: form.type,
      address: form.address,
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng),
      description: form.description || undefined,
      phone: form.phone || undefined,
      website: form.website || undefined,
      services: form.services.length ? form.services : undefined,
      openHour: form.openHour || undefined,
      closeHour: form.closeHour || undefined,
      emergencyServices: form.emergencyServices,
      photos: photoPreviews.length ? photoPreviews : undefined,
    });
    setForm(EMPTY);
    setPhotoPreviews([]);
    onClose();
  }

  return (
    <>
      {open && !pickingLocation && (
        <div className="fixed inset-0 bg-black/20 z-[1500]" onClick={onClose} />
      )}

      <div
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[2000] flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
          <h2 className="text-base font-semibold text-gray-800">Add Facility</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">

            {/* Basic Info */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Basic Info</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Facility Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="e.g. Shibuya Medical Center"
                  required
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={form.type}
                  onChange={e => set('type', e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
                >
                  {FACILITY_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Brief description of the facility…"
                  rows={3}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                />
              </div>
            </section>

            {/* Contact */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Contact</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={e => set('address', e.target.value)}
                  placeholder="Street address"
                  required
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder="+81-3-XXXX-XXXX"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                <input
                  type="url"
                  value={form.website}
                  onChange={e => set('website', e.target.value)}
                  placeholder="https://"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </section>

            {/* Services */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Services</h3>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen(o => !o)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white text-left flex items-center justify-between"
                >
                  <span className="text-gray-500">
                    {form.services.length === 0 ? 'Select services…' : `${form.services.length} selected`}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {servicesOpen && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {SERVICES_OPTIONS.map(s => (
                      <label key={s} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.services.includes(s)}
                          onChange={() => toggleService(s)}
                          className="rounded border-gray-300 text-primary-600"
                        />
                        <span className="text-sm text-gray-700">{s}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {form.services.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {form.services.map(s => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full"
                    >
                      {s}
                      <button type="button" onClick={() => toggleService(s)} className="hover:text-primary-900 leading-none">×</button>
                    </span>
                  ))}
                </div>
              )}
            </section>

            {/* Operating Hours */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Operating Hours</h3>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Opens</label>
                  <input
                    type="time"
                    value={form.openHour}
                    onChange={e => set('openHour', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Closes</label>
                  <input
                    type="time"
                    value={form.closeHour}
                    onChange={e => set('closeHour', e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </section>

            {/* Location */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</h3>

              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Latitude <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={form.lat}
                    onChange={e => set('lat', e.target.value)}
                    placeholder="35.6762"
                    required
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Longitude <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={form.lng}
                    onChange={e => set('lng', e.target.value)}
                    placeholder="139.6503"
                    required
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onPickLocation}
                className={`w-full flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-lg border transition-colors ${
                  pickingLocation
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary-400'
                }`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {pickingLocation ? 'Click on the map to set location…' : 'Pick on Map'}
              </button>
            </section>

            {/* Photos */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Photos</h3>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 px-3 py-8 text-sm rounded-lg border-2 border-dashed border-gray-200 hover:border-primary-400 text-gray-400 hover:text-primary-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Click to upload photos</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={e => handlePhotos(e.target.files)}
              />

              {photoPreviews.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {photoPreviews.map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden group">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removePhoto(i)}
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Emergency Services */}
            <section className="pb-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.emergencyServices}
                  onClick={() => set('emergencyServices', !form.emergencyServices)}
                  className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
                    form.emergencyServices ? 'bg-red-500' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      form.emergencyServices ? 'translate-x-4' : ''
                    }`}
                  />
                </button>
                <div>
                  <p className="text-sm font-medium text-gray-700">Emergency Services</p>
                  <p className="text-xs text-gray-400">Facility supports 24/7 emergency care</p>
                </div>
              </label>
            </section>

          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-gray-100 flex gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-sm rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors font-medium"
            >
              Add Facility
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
