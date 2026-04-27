function SpreadsheetGlyph() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" opacity="0.12" />
      <path
        d="M8 8h3v3H8V8zm5 0h3v3h-3V8zm-5 5h3v3H8v-3zm5 0h3v3h-3v-3z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ProtonDocChrome() {
  const dateLabel = new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <header className="proton-chrome" role="banner">
      <div className="proton-chrome__inner">
        <div className="proton-chrome__doc">
          <div className="proton-chrome__icon" aria-hidden>
            <SpreadsheetGlyph />
          </div>
          <div className="proton-chrome__titles">
            <span className="proton-chrome__name">
              Feuille de calcul sans titre — {dateLabel}
            </span>
          </div>
        </div>

        <span className="proton-chrome__badge">Chiffré de bout en bout</span>

        <div className="proton-chrome__actions">
          <button type="button" className="proton-chrome__share">
            Partager
          </button>
          <button
            type="button"
            className="proton-chrome__avatar"
            aria-label="Compte"
          >
            <span className="proton-chrome__avatar-initial">U</span>
          </button>
        </div>
      </div>
    </header>
  )
}
