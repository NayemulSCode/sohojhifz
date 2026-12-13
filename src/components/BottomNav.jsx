import { activeTab } from './AppBar.jsx'
import { HomeIcon, BookIcon, PathIcon, SettingsIcon } from './Icons.jsx'

// Phone-style tab bar, shown only on small screens.
export default function BottomNav({ route, onSettings }) {
  const tab = activeTab(route)
  const items = [
    { key: 'home', href: '#/', label: 'হোম', Icon: HomeIcon },
    { key: 'ayat', href: '#/ayat', label: 'আয়াত', Icon: BookIcon },
    { key: 'paths', href: '#/paths', label: 'ধাপে ধাপে', Icon: PathIcon },
  ]
  return (
    <nav className="tabbar" aria-label="প্রধান মেনু">
      {items.map(({ key, href, label, Icon }) => (
        <a key={key} href={href} className={tab === key ? 'is-on' : ''} aria-current={tab === key ? 'page' : undefined}>
          <Icon /><span>{label}</span>
        </a>
      ))}
      <button type="button" onClick={onSettings}>
        <SettingsIcon /><span>সেটিংস</span>
      </button>
    </nav>
  )
}
