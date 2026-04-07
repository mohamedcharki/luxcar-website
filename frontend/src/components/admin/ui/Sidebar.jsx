import React, { useState, useRef, useEffect } from 'react';
import { LayoutDashboard, Car, Calendar, MapPin, LogOut, Settings, ChevronLeft, ChevronRight, X, Camera, User, Mail, Phone, Save, CheckCircle, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../../context/ThemeContext';

const TABS = [
  { id: 'stats', label: 'Vue d\'ensemble', icon: LayoutDashboard },
  { id: 'reservations', label: 'Réservations', icon: Calendar },
  { id: 'cars', label: 'Flotte', icon: Car },
  { id: 'destinations', label: 'Destinations', icon: MapPin },
];

// ─── Settings Modal ────────────────────────────────────────────────────────────
function SettingsModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [avatar, setAvatar] = useState(() => localStorage.getItem('adminAvatar') || null);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setAvatar(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Persist avatar in localStorage
    if (avatar) localStorage.setItem('adminAvatar', avatar);
    else localStorage.removeItem('adminAvatar');
    // Update user in localStorage
    const saved = localStorage.getItem('user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const updated = { ...parsed, ...form };
        localStorage.setItem('user', JSON.stringify(updated));
      } catch {}
    }
    onSave({ ...form, avatar });
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1200);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#1f2937] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-[#1f2937]">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Paramètres du profil</h2>
              <p className="text-xs text-gray-500 mt-0.5">Modifiez vos informations d'administrateur</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#1f2937] transition-all"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Avatar Upload */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-bold text-3xl shadow-xl border-2 border-white/10 overflow-hidden">
                  {avatar
                    ? <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                    : <span>{form.name?.charAt(0)?.toUpperCase() || 'A'}</span>
                  }
                </div>
                <button
                  type="button"
                  onClick={() => fileRef.current.click()}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-red-500 hover:bg-red-400 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-[#111827] transition-all"
                >
                  <Camera size={14} className="text-white" />
                </button>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              <button
                type="button"
                onClick={() => fileRef.current.click()}
                className="text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                Changer la photo de profil
              </button>
            </div>

            {/* Fields */}
            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Nom complet</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="Votre nom"
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 dark:bg-[#0f172a] border border-gray-200 dark:border-[#374151] rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Adresse email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    placeholder="admin@email.com"
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 dark:bg-[#0f172a] border border-gray-200 dark:border-[#374151] rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Téléphone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+212 6XX XX XX XX"
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 dark:bg-[#0f172a] border border-gray-200 dark:border-[#374151] rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all shadow-lg ${
                saved
                  ? 'bg-green-500 text-white'
                  : 'bg-red-500 hover:bg-red-400 text-white hover:shadow-red-500/30 hover:shadow-xl'
              }`}
            >
              {saved ? (
                <><CheckCircle size={18} /> Enregistré !</>
              ) : (
                <><Save size={18} /> Sauvegarder les modifications</>
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ activeTab, setActiveTab, onNavigate, user, logout }) {
  const { theme, toggleTheme } = useTheme();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [adminInfo, setAdminInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    avatar: localStorage.getItem('adminAvatar') || null,
  });

  // Sync when user prop changes
  useEffect(() => {
    setAdminInfo(prev => ({
      ...prev,
      name: user?.name || prev.name,
      email: user?.email || prev.email,
      phone: user?.phone || prev.phone,
    }));
  }, [user]);

  const handleLogout = () => { logout(); onNavigate('home'); };

  const handleSave = (updated) => {
    setAdminInfo(updated);
  };

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? '80px' : '280px' }}
        className="bg-white dark:bg-[#111827] border-r border-gray-200 dark:border-[#1f2937] flex-col hidden lg:flex fixed h-screen z-40 transition-all duration-300"
      >
        {/* Logo Area */}
        <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-[#1f2937] h-20 shrink-0">
          <AnimatePresence mode="wait">
            {!isCollapsed && (
               <motion.button
                 initial={{ opacity: 0, w: 0 }}
                 animate={{ opacity: 1, w: 'auto' }}
                 exit={{ opacity: 0, w: 0 }}
                 onClick={() => onNavigate('home')}
                 className="flex items-center text-left whitespace-nowrap overflow-hidden"
               >
                 <img src="/logo-nobg.png" alt="Logo" className="h-10 w-auto object-contain" />
               </motion.button>
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-gray-100 dark:bg-[#1f2937] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors flex-shrink-0 mx-auto"
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Navigation Area */}
        <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto w-full overflow-x-hidden">
          {!isCollapsed && <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 ml-4">Menu Principal</p>}
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              title={isCollapsed ? label : ''}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 relative group overflow-hidden ${
                activeTab === id
                  ? 'bg-red-500/10 text-red-500'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1f2937] hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {activeTab === id && (
                <motion.div layoutId="activeTabIndicator" className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-r-md" />
              )}
              <Icon size={20} className={`shrink-0 ${activeTab === id ? 'text-red-500' : 'text-gray-500 group-hover:text-gray-300'}`} strokeWidth={activeTab === id ? 2.5 : 2} />
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </nav>

        {/* User Profile Area */}
        <div className="p-4 border-t border-gray-100 dark:border-[#1f2937] bg-gray-50 dark:bg-[#0f172a]/50 shrink-0">
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} mb-4`}>
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg border border-white/10 shrink-0">
                {adminInfo.avatar
                  ? <img src={adminInfo.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  : <span>{adminInfo.name?.charAt(0)?.toUpperCase() || 'A'}</span>
                }
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{adminInfo.name}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    En ligne
                  </p>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <div className="flex items-center gap-1">
                <button
                  onClick={toggleTheme}
                  className="text-gray-500 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1f2937] transition-all shrink-0"
                  title={theme === 'dark' ? 'Passer au mode clair' : 'Passer au mode sombre'}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="text-gray-500 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#1f2937] transition-all shrink-0"
                  title="Paramètres"
                >
                  <Settings size={18} />
                </button>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            title={isCollapsed ? 'Déconnexion' : ''}
            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-center gap-2'} bg-transparent hover:bg-red-500/5 dark:hover:bg-red-500/10 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 border border-transparent hover:border-red-500/10 dark:hover:border-red-500/20 text-sm font-semibold transition-all px-4 py-2.5 rounded-xl group`}
          >
            <LogOut size={18} className="group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors shrink-0" />
            {!isCollapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </motion.aside>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          user={adminInfo}
          onClose={() => setShowSettings(false)}
          onSave={handleSave}
        />
      )}
    </>
  );
}

export default Sidebar;
