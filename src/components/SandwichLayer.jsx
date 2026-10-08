// Visual satu lapis bahan sandwich, digambar murni dengan CSS.
// Dipakai di Hero (versi compact) & Product (versi exploded interaktif).

export default function SandwichLayer({ id, width = 300, compact = false }) {
  const h = compact ? 0.72 : 1
  const base = { width }

  switch (id) {
    case 'roti-atas':
      return (
        <div style={{ ...base, height: 74 * h }} className="relative">
          <div className="layer-bread-top absolute inset-x-0 top-0 h-full rounded-[26px] rounded-b-xl" />
          <div className="absolute inset-x-3 top-2 h-3 rounded-full bg-white/30 blur-[2px]" />
        </div>
      )
    case 'mayo':
      return (
        <div style={{ ...base, height: 18 * h }} className="relative">
          <div className="layer-mayo absolute inset-x-2 top-0 h-full rounded-full" />
        </div>
      )
    case 'saus':
      return (
        <div style={{ ...base, height: 18 * h }} className="relative">
          <div className="layer-sauce absolute inset-x-1 top-0 h-full rounded-full" />
        </div>
      )
    case 'timun': {
      const size = 34 * h
      return (
        <div style={{ ...base, height: size }} className="relative flex items-end justify-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="layer-cucumber relative rounded-full border-[3px] border-[#74C69D] shadow-sm"
              style={{ width: size, height: size }}
            >
              <div
                className="absolute inset-1.5 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, #e8f8ec 0%, #c2ead0 60%, #a9dfbc 100%)',
                }}
              />
            </div>
          ))}
        </div>
      )
    }
    case 'selada':
      return (
        <div style={{ ...base, height: 26 * h }} className="relative">
          <div className="layer-lettuce absolute -inset-x-3 top-0 h-full rounded-[45%]" />
          <div className="layer-lettuce absolute inset-x-1 top-1 h-[70%] rounded-[45%] opacity-80" />
        </div>
      )
    case 'telur': {
      return (
        <div style={{ ...base, height: 44 * h }} className="relative">
          <div className="layer-egg-white absolute inset-x-0 top-0 h-full rounded-2xl" />
          <div
            className="absolute left-1/2 top-1/2 h-[72%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: 'radial-gradient(circle at 35% 30%, #ffd97a 0%, #f4b942 70%, #e09b1a 100%)' }}
          />
        </div>
      )
    }
    case 'beef':
      return (
        <div style={{ ...base, height: 36 * h }} className="relative">
          <div className="layer-beef absolute inset-x-0 top-0 h-full rounded-2xl" />
          <div className="absolute inset-x-4 top-1/2 h-[2px] -translate-y-1/2 rounded bg-white/15" />
        </div>
      )
    case 'roti-bawah':
      return (
        <div style={{ ...base, height: 46 * h }} className="relative">
          <div className="layer-bread-bottom absolute inset-x-0 top-0 h-full rounded-t-xl rounded-b-[22px]" />
        </div>
      )
    default:
      return null
  }
}
