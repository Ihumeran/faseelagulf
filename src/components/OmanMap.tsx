/** Shared keyless Google map embed used by both consumer and farmer views. */

const OmanMap = ({ lat, lng, zoom, height = 450, title = 'Map of Oman' }: { lat?: number | null; lng?: number | null; zoom?: number; height?: number; title?: string }) => {
  const q = lat != null && lng != null ? `${lat},${lng}` : 'Oman';
  const z = zoom ?? (lat != null ? 12 : 6);
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-gold/20" style={{ height }}>
      <iframe title={title} width="100%" height="100%" style={{ border: 0 }} loading="lazy"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&output=embed`} />
    </div>
  );
};

export default OmanMap;
