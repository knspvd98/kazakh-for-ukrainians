import { Sparkles } from "lucide-react";
import { AppRoute, navItems } from "../../app/routes";

export function TopBar({ route, setRoute, onOpenDrawer }: { route: AppRoute; setRoute: (route: AppRoute) => void; onOpenDrawer: () => void }) {
  const reference = navItems.filter(item => ["grammar","tables","vocabulary","phrases","audio","qa"].includes(item.view));
  const primary = navItems.filter(item => !reference.includes(item));
  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={() => setRoute({ view: "home" })}>
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" focusable="false">
            <defs>
              <clipPath id="topbar-kz-ua-circle">
                <circle cx="32" cy="32" r="29" />
              </clipPath>
            </defs>
            <g clipPath="url(#topbar-kz-ua-circle)">
              <rect x="2" y="2" width="30" height="60" fill="#00AFCA" />
              <g fill="#FEC50C" opacity="0.92">
                <path d="M8.5 19l1.8 2.4-1.8 2.4-1.8-2.4zM8.5 26.2l1.8 2.4-1.8 2.4-1.8-2.4zM8.5 33.4l1.8 2.4-1.8 2.4-1.8-2.4zM8.5 40.6l1.8 2.4-1.8 2.4-1.8-2.4z" />
              </g>
              <g stroke="#FEC50C" strokeWidth="1.4" strokeLinecap="round">
                <line x1="20.8" y1="16.4" x2="20.8" y2="19.1" />
                <line x1="20.8" y1="31.5" x2="20.8" y2="34.2" />
                <line x1="11.9" y1="25.3" x2="14.6" y2="25.3" />
                <line x1="27.0" y1="25.3" x2="29.7" y2="25.3" />
                <line x1="14.5" y1="19.0" x2="16.4" y2="20.9" />
                <line x1="25.2" y1="29.7" x2="27.1" y2="31.6" />
                <line x1="27.1" y1="19.0" x2="25.2" y2="20.9" />
                <line x1="16.4" y1="29.7" x2="14.5" y2="31.6" />
                <line x1="17.4" y1="17.1" x2="18.4" y2="19.6" />
                <line x1="23.2" y1="31.0" x2="24.2" y2="33.5" />
                <line x1="24.2" y1="17.1" x2="23.2" y2="19.6" />
                <line x1="18.4" y1="31.0" x2="17.4" y2="33.5" />
                <line x1="12.6" y1="21.9" x2="15.1" y2="22.9" />
                <line x1="26.5" y1="27.7" x2="29.0" y2="28.7" />
                <line x1="29.0" y1="21.9" x2="26.5" y2="22.9" />
                <line x1="15.1" y1="27.7" x2="12.6" y2="28.7" />
              </g>
              <circle cx="20.8" cy="25.3" r="4.5" fill="#FEC50C" />
              <path
                fill="#FEC50C"
                d="M11.8 35.6c2.1 2.2 4.7 3.6 7.5 3.9-.2-.8.1-1.6.9-1.9.6-.2 1.1-.1 1.6.2-.5.2-.7.6-.6 1.1.3.3.7.5 1.1.5 2.7-.3 5.3-1.7 7.4-3.8-.7 2.8-2.6 5.1-5.5 6.2l.8 2.6c-1.4.2-2.7-.1-3.8-.9l-.4.9-.4-.9c-1.1.8-2.4 1.1-3.8.9l.8-2.6c-2.9-1.1-4.8-3.4-5.6-6.2z"
              />
              <rect x="32" y="2" width="30" height="30" fill="#0057B7" />
              <rect x="32" y="32" width="30" height="30" fill="#FFD700" />
              <line x1="32" y1="2" x2="32" y2="62" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="0.9" />
            </g>
            <circle cx="32" cy="32" r="29.5" fill="none" stroke="#ffffff" strokeOpacity="0.92" strokeWidth="2.5" />
          </svg>
        </span>
        <span><strong>Казахська через українську</strong><small>інтерактивний курс</small></span>
      </button>
      <nav className="topnav" aria-label="Головна навігація">
        {primary.map((item) => (
          <button key={item.view} className={route.view === item.view ? "active" : ""} onClick={() => setRoute({ view: item.view })}>{item.label}</button>
        ))}
        <select className="reference-select" aria-label="Довідники та аудіо" value={reference.find(item=>item.view===route.view)?.view ?? ""}
          onChange={event=>{const item=reference.find(item=>item.view===event.target.value);if(item)setRoute({view:item.view});}}>
          <option value="" disabled>Довідники</option>
          {reference.map(item=><option key={item.view} value={item.view}>{item.label}</option>)}
        </select>
      </nav>
      <div className="top-actions">
        <button className="reference-button" onClick={onOpenDrawer}><Sparkles size={18} /> Довідка</button>
      </div>
    </header>
  );
}
