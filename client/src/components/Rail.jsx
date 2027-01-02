import './Rail.css'

const rails = [
  { title: 'Knits', images: ['knit1', 'knit2', 'knit3', 'knit4', 'knit5', 'knit6'] },
  { title: 'Woven', images: ['woven1', 'woven2', 'woven3', 'woven4', 'woven5', 'woven6'] },
]

function Rail() {
  return (
    <div className="rails">
      <svg width="0" height="0">
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a566" />
          <stop offset="1" stopColor="#7a4a21" />
        </linearGradient>
      </svg>

      {rails.map((rail, r) => (
        <div key={rail.title}>
          <p className="rail-title">{rail.title}</p>
          <div className="rail">
            {rail.images.map((name, i) => (
              <div className="drop" key={name} style={{ animationDelay: `${(r * 6 + i) * 0.35}s` }}>
                <div className="sway">
                  <svg className="hanger" viewBox="0 0 100 34">
                    <path d="M50 16V9Q50 2 57 5" fill="none" stroke="#8b9096" strokeWidth="2.5" />
                    <path d="M50 14L92 28Q94 33 88 33L50 23L12 33Q6 33 8 28Z" fill="url(#wood)" />
                  </svg>
                  <img src={`/${name}.png`} alt={`${rail.title} ${i + 1}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Rail