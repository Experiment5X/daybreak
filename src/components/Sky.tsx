export default function Sky({
  text,
  night = false,
}: {
  text: string
  night?: boolean
}) {
  const storm = /thunder|storm/i.test(text)
  const rain = /rain|shower|drizzle/i.test(text)
  const snow = /snow|sleet|ice/i.test(text)
  const fog = /fog|haze|smoke/i.test(text)
  const cloud = storm || rain || snow || fog || /cloud|overcast|partly sunny/i.test(text)
  return (
    <svg
      aria-hidden="true"
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {(!cloud || /partly|mostly sunny|mostly clear/i.test(text)) && (
        <g transform={cloud ? 'translate(2 1) scale(.74)' : undefined}>
          {night ? (
            <path
              fill="#f8ca6b"
              stroke="#bd862c"
              d="M26 7a17 17 0 1 0 15 22A17 17 0 0 1 26 7Z"
            />
          ) : (
            <>
              <circle cx="24" cy="24" r="10" fill="#ffbf43" stroke="#e79b21" />
              <path
                stroke="#e79b21"
                d="M24 4v5m0 30v5M4 24h5m30 0h5M10 10l4 4m20 20 4 4M10 38l4-4m20-20 4-4"
              />
            </>
          )}
        </g>
      )}
      {cloud && (
        <path
          d="M12 34a7 7 0 0 1 2-14 11 11 0 0 1 21 1 6.5 6.5 0 1 1 1 13Z"
          stroke="#547477"
          fill={rain || storm ? '#adc5c7' : '#e0eceb'}
        />
      )}
      {storm ? (
        <path d="M26 29l-6 9h6l-3 7" stroke="#da901a" />
      ) : snow ? (
        <path d="M14 40h1m9 3h1m9-3h1" stroke="#4587b4" />
      ) : rain ? (
        <path d="M16 38l-2 5m12-5-2 5m12-5-2 5" stroke="#4587b4" />
      ) : fog ? (
        <path d="M11 39h26m-20 5h14" stroke="#547477" />
      ) : null}
    </svg>
  )
}
