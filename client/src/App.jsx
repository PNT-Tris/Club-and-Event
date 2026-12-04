import { useEffect, useRef, useState } from 'react';
import { Routes, Route, NavLink, Link, useNavigate } from 'react-router-dom';
import { CalendarDays, Check, LayoutDashboard, LogIn, LogOut, Menu, Moon, Palette, Sun, Users, UserRound, ClipboardList, X } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Clubs from './pages/Clubs';
import ClubDetail from './pages/ClubDetail';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import MyActivities from './pages/MyActivities';
import AttendanceManagement from './pages/AttendanceManagement';
import ClubApplicationForm from './pages/ClubApplicationForm';
import MyClubApplications from './pages/MyClubApplications';
import NotFound from './pages/NotFound';
import { Loading } from './components';

const APPEARANCE_KEY = 'clubhub.appearance';
const ACCENT_PRESETS = [
  { name: 'Rừng', color: '#416A52' },
  { name: 'Đại dương', color: '#42677B' },
  { name: 'Đất nung', color: '#946346' },
  { name: 'Mận', color: '#725B78' },
];

function readAppearance() {
  try {
    const saved = JSON.parse(localStorage.getItem(APPEARANCE_KEY) || 'null');
    return {
      mode: saved?.mode === 'dark' ? 'dark' : 'light',
      accent: /^#[\da-f]{6}$/i.test(saved?.accent || '') ? saved.accent : ACCENT_PRESETS[0].color,
    };
  } catch {
    return { mode: 'light', accent: ACCENT_PRESETS[0].color };
  }
}

function getAccentTextColor(hex) {
  const channels = hex.slice(1).match(/.{2}/g)?.map((channel) => parseInt(channel, 16) / 255) || [0, 0, 0];
  const [red, green, blue] = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  return luminance > 0.183 ? '#000000' : '#FFFFFF';
}

function getReadableAccent(hex, mode) {
  const toLinear = (value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  const luminance = (channels) => 0.2126 * toLinear(channels[0] / 255) + 0.7152 * toLinear(channels[1] / 255) + 0.0722 * toLinear(channels[2] / 255);
  const source = hex.slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16));
  const page = (mode === 'dark' ? '#252d27' : '#ffffff').slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16));
  const pageLuminance = luminance(page);
  const meetsContrast = (channels) => {
    const colorLuminance = luminance(channels);
    return (Math.max(colorLuminance, pageLuminance) + 0.05) / (Math.min(colorLuminance, pageLuminance) + 0.05) >= 4.5;
  };
  if (meetsContrast(source)) return hex;
  const target = mode === 'dark' ? 255 : 0;
  for (let step = 1; step <= 100; step += 1) {
    const channels = source.map((channel) => Math.round(channel + (target - channel) * step / 100));
    if (meetsContrast(channels)) return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
  }
  return mode === 'dark' ? '#ffffff' : '#202720';
}

function ProtectedHint() { return <div className="container page"><div className="empty"><h2>Bạn cần đăng nhập</h2><p>Đăng nhập để xem nội dung cá nhân.</p><Link className="btn btn-primary" to="/auth">Đăng nhập</Link></div></div>; }

export default function App() {
  const { user, logout, isReady, sessionError, retrySession } = useAuth();
  const [menu, setMenu] = useState(false);
  const [appearance, setAppearance] = useState(readAppearance);
  const [themeOpen, setThemeOpen] = useState(false);
  const themeControl = useRef(null);
  const navigate = useNavigate();
  function signOut() { logout(); setMenu(false); navigate('/'); }
  const closeMenu = () => setMenu(false);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = appearance.mode;
    root.style.setProperty('--accent', appearance.accent);
    root.style.setProperty('--accent-contrast', getAccentTextColor(appearance.accent));
    root.style.setProperty('--accent-ink', getReadableAccent(appearance.accent, appearance.mode));
    try { localStorage.setItem(APPEARANCE_KEY, JSON.stringify(appearance)); } catch { /* Storage may be unavailable in private browsing. */ }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = appearance.mode === 'dark' ? '#171D19' : '#F4F5F2';
  }, [appearance]);

  useEffect(() => {
    if (!themeOpen) return undefined;
    function closeOnOutsideClick(event) {
      if (!themeControl.current?.contains(event.target)) setThemeOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') setThemeOpen(false);
    }
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [themeOpen]);

  if (!isReady) return <main className="container page"><Loading text="Đang khôi phục phiên đăng nhập..."/></main>;

  return <>
    <header className="topbar">
      <Link to="/" className="brand" onClick={closeMenu}><span className="brand-mark">C</span>Club<span>Hub</span></Link>
      <button className="mobile-menu" aria-label="Mở menu" onClick={() => setMenu(!menu)}><Menu/></button>
      <nav className={menu ? 'nav open' : 'nav'}>
        <NavLink to="/events" onClick={closeMenu}><CalendarDays size={17}/> Sự kiện</NavLink>
        <NavLink to="/clubs" onClick={closeMenu}><Users size={17}/> Câu lạc bộ</NavLink>
        {user && <NavLink to="/my-activities" onClick={closeMenu}><ClipboardList size={17}/> Hoạt động của tôi</NavLink>}
        {user && <NavLink to="/attendance-management" onClick={closeMenu}>Quản lý điểm danh</NavLink>}
        {user && <NavLink to="/my-club-applications" onClick={closeMenu}>Hồ sơ CLB</NavLink>}
        {user && <NavLink to="/profile" onClick={closeMenu}><UserRound size={17}/> Cá nhân</NavLink>}
        {user?.role === 'admin' && <NavLink to="/dashboard" onClick={closeMenu}><LayoutDashboard size={17}/> Quản trị</NavLink>}
      </nav>
      <div className="top-actions">
        <div className="theme-control" ref={themeControl}>
          <button className="theme-trigger" type="button" aria-expanded={themeOpen} aria-controls="theme-settings" onClick={() => setThemeOpen((open) => !open)}>
            <Palette size={16}/><span className="theme-trigger-label">Giao diện</span>
          </button>
          {themeOpen && <section className="theme-popover" id="theme-settings" aria-label="Tùy chỉnh giao diện">
            <div className="theme-popover-heading"><strong>Tùy chỉnh giao diện</strong><button type="button" className="icon-action" aria-label="Đóng tùy chỉnh giao diện" onClick={() => setThemeOpen(false)}><X size={16}/></button></div>
            <p className="theme-setting-label">Chế độ hiển thị</p>
            <div className="theme-mode-options" role="group" aria-label="Chế độ hiển thị">
              <button type="button" aria-pressed={appearance.mode === 'light'} className={appearance.mode === 'light' ? 'active' : ''} onClick={() => setAppearance((current) => ({ ...current, mode: 'light' }))}><Sun size={15}/> Sáng</button>
              <button type="button" aria-pressed={appearance.mode === 'dark'} className={appearance.mode === 'dark' ? 'active' : ''} onClick={() => setAppearance((current) => ({ ...current, mode: 'dark' }))}><Moon size={15}/> Tối</button>
            </div>
            <p className="theme-setting-label">Màu nhấn</p>
            <div className="theme-swatches" role="group" aria-label="Màu nhấn có sẵn">
              {ACCENT_PRESETS.map((preset) => <button key={preset.color} type="button" className={`theme-swatch${appearance.accent.toLowerCase() === preset.color.toLowerCase() ? ' active' : ''}`} style={{ '--swatch-color': preset.color }} aria-label={`Màu ${preset.name}`} aria-pressed={appearance.accent.toLowerCase() === preset.color.toLowerCase()} onClick={() => setAppearance((current) => ({ ...current, accent: preset.color }))}>{appearance.accent.toLowerCase() === preset.color.toLowerCase() && <Check size={15}/>}</button>)}
            </div>
            <label className="theme-custom-color"><span>Màu tùy chỉnh</span><input type="color" aria-label="Chọn màu nhấn tùy chỉnh" value={appearance.accent} onChange={(event) => setAppearance((current) => ({ ...current, accent: event.target.value }))}/></label>
            <p className="theme-footnote">Tùy chọn được lưu trên thiết bị này.</p>
          </section>}
        </div>
        {user ? <><span className="user-chip">Xin chào, {user.name}</span><button className="icon-btn" title="Đăng xuất" onClick={signOut}><LogOut size={18}/></button></> : <Link className="btn btn-small" to="/auth"><LogIn size={16}/> Đăng nhập</Link>}
      </div>
    </header>
    <main>{sessionError && <div className="container"><div className="notice error" role="alert">{sessionError} <button className="btn btn-small" type="button" onClick={retrySession}>Thử lại</button></div></div>}<Routes>
      <Route path="/" element={<Home/>}/><Route path="/events" element={<Events/>}/><Route path="/events/:id" element={<EventDetail/>}/>
      <Route path="/clubs" element={<Clubs/>}/><Route path="/clubs/:id" element={<ClubDetail/>}/>
      <Route path="/club-applications/new" element={<ClubApplicationForm/>}/><Route path="/my-club-applications" element={<MyClubApplications/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/><Route path="/auth" element={<Auth/>}/>
      <Route path="/profile" element={user ? <Profile/> : <ProtectedHint/>}/><Route path="/my-activities" element={user ? <MyActivities/> : <ProtectedHint/>}/>
      <Route path="/attendance-management" element={user ? <AttendanceManagement/> : <ProtectedHint/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Routes></main>
    <footer><div className="footer-inner"><Link to="/" className="brand">Club<span>Hub</span></Link><p>Nơi cộng đồng gặp gỡ, ý tưởng bắt đầu.</p><small>© 2026 ClubHub · Student community platform</small></div></footer>
  </>;
}
