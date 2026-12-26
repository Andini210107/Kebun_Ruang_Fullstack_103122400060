import { useEffect, useMemo, useState } from 'react';
import {
  Sprout,
  LayoutDashboard,
  Leaf,
  LogOut,
  Plus,
  Search,
  Droplets,
  Sun,
  Pencil,
  Trash2,
  X,
  Menu,
  Flower2,
  TreeDeciduous,
  CircleCheck,
  AlertCircle,
  CalendarDays,
  MapPin,
  LoaderCircle,
  LockKeyhole,
  Mail,
  User,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { apiRequest } from './services/api';
import './App.css';

const STATUS_OPTIONS = [
  { value: 'SEHAT', label: 'Sehat' },
  { value: 'PERLU_DISIRAM', label: 'Perlu disiram' },
  { value: 'PERLU_PERAWATAN', label: 'Perlu perawatan' },
];

const EMPTY_FORM = {
  name: '',
  scientific: '',
  category: 'Hias',
  location: '',
  wateringDays: 3,
  lastWatered: '',
  status: 'SEHAT',
  notes: '',
};

function getStatusLabel(status) {
  return STATUS_OPTIONS.find((item) => item.value === status)?.label ?? status;
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'Terjadi kesalahan.';
}

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem('kebunruang_token') || '',
  );
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kebunruang_user') || 'null');
    } catch {
      return null;
    }
  });

  const [plants, setPlants] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [activePage, setActivePage] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('SEMUA');
  const [showForm, setShowForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);
  const [plantForm, setPlantForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function loadPlants(currentToken = token) {
    if (!currentToken) return;

    setLoading(true);
    setError('');

    try {
      const [plantData, statsData] = await Promise.all([
        apiRequest('/plants', {}, currentToken),
        apiRequest('/plants/stats', {}, currentToken).catch(() => null),
      ]);

      setPlants(Array.isArray(plantData) ? plantData : plantData.data || []);
      setStats(statsData);
    } catch (err) {
      setError(getErrorMessage(err));

      if (
        getErrorMessage(err).toLowerCase().includes('unauthorized') ||
        getErrorMessage(err).includes('401')
      ) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) loadPlants(token);
  }, [token]);

  async function handleAuth(event) {
    event.preventDefault();
    setError('');
    setAuthLoading(true);

    try {
      const endpoint =
        authMode === 'login' ? '/auth/login' : '/auth/register';

      const payload =
        authMode === 'login'
          ? {
              email: authForm.email,
              password: authForm.password,
            }
          : authForm;

      const result = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (authMode === 'register') {
        setAuthMode('login');
        setSuccess('Pendaftaran berhasil. Silakan masuk.');
        setAuthForm((previous) => ({
          ...previous,
          password: '',
        }));
        return;
      }

      const receivedToken =
        result.access_token || result.accessToken || result.token;

      if (!receivedToken) {
        throw new Error(
          'Login berhasil tetapi token tidak ditemukan pada respons API.',
        );
      }

      const account = result.user || {
        name: authForm.email.split('@')[0],
        email: authForm.email,
      };

      localStorage.setItem('kebunruang_token', receivedToken);
      localStorage.setItem('kebunruang_user', JSON.stringify(account));

      setToken(receivedToken);
      setUser(account);
      setSuccess('Selamat datang kembali!');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setAuthLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('kebunruang_token');
    localStorage.removeItem('kebunruang_user');
    setToken('');
    setUser(null);
    setPlants([]);
    setStats(null);
    setError('');
    setSuccess('');
  }

  function openCreateForm() {
    setEditingPlant(null);
    setPlantForm(EMPTY_FORM);
    setError('');
    setShowForm(true);
  }

  function openEditForm(plant) {
    setEditingPlant(plant);
    setPlantForm({
      name: plant.name || '',
      scientific: plant.scientific || '',
      category: plant.category || 'Hias',
      location: plant.location || '',
      wateringDays: plant.wateringDays || 3,
      lastWatered: plant.lastWatered
        ? new Date(plant.lastWatered).toISOString().slice(0, 10)
        : '',
      status: plant.status || 'SEHAT',
      notes: plant.notes || '',
    });
    setError('');
    setShowForm(true);
  }

  async function savePlant(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    const payload = {
      ...plantForm,
      wateringDays: Number(plantForm.wateringDays),
      lastWatered: plantForm.lastWatered || null,
    };

    try {
      if (editingPlant) {
        await apiRequest(
          `/plants/${editingPlant.id}`,
          {
            method: 'PATCH',
            body: JSON.stringify(payload),
          },
          token,
        );
        setSuccess('Data tanaman berhasil diperbarui.');
      } else {
        await apiRequest(
          '/plants',
          {
            method: 'POST',
            body: JSON.stringify(payload),
          },
          token,
        );
        setSuccess('Tanaman berhasil ditambahkan.');
      }

      setShowForm(false);
      setPlantForm(EMPTY_FORM);
      setEditingPlant(null);
      await loadPlants();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function deletePlant(plant) {
    const confirmed = window.confirm(
      `Yakin ingin menghapus tanaman "${plant.name}"?`,
    );

    if (!confirmed) return;

    setError('');
    setSuccess('');

    try {
      await apiRequest(
        `/plants/${plant.id}`,
        { method: 'DELETE' },
        token,
      );
      setSuccess('Tanaman berhasil dihapus.');
      await loadPlants();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        plant.name?.toLowerCase().includes(keyword) ||
        plant.category?.toLowerCase().includes(keyword) ||
        plant.location?.toLowerCase().includes(keyword);

      const matchesFilter =
        filter === 'SEMUA' || plant.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [plants, search, filter]);

  const healthyCount =
    stats?.healthy ??
    stats?.sehat ??
    plants.filter((plant) => plant.status === 'SEHAT').length;

  const wateringCount =
    stats?.needsWatering ??
    stats?.perluDisiram ??
    plants.filter((plant) => plant.status === 'PERLU_DISIRAM').length;

  const careCount =
    stats?.needsCare ??
    stats?.perluPerawatan ??
    plants.filter((plant) => plant.status === 'PERLU_PERAWATAN').length;

  const totalCount = stats?.total ?? plants.length;

  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-decoration auth-decoration-one" />
        <div className="auth-decoration auth-decoration-two" />

        <div className="auth-left">
          <div className="auth-brand">
            <div className="brand-icon"><Sprout size={25} /></div>
            <span>KebunRuang</span>
          </div>

          <div className="auth-hero">
            <span className="eyebrow">RUANG HIJAU, HIDUP LEBIH BAIK</span>
            <h1>
              Rawat tanamanmu,
              <br />
              <span>tumbuhkan kebahagiaan.</span>
            </h1>
            <p>
              Satu ruang untuk mengelola koleksi tanaman, mengingat jadwal
              penyiraman, dan menjaga kebun kecilmu tetap tumbuh.
            </p>
            <div className="auth-plant-art">
              <div className="art-circle">
                <Sprout size={115} strokeWidth={1} />
              </div>
              <span className="art-caption">Grow at your own pace.</span>
            </div>
          </div>

          <div className="auth-footer">
            © 2026 KebunRuang. Tumbuh bersama alam.
          </div>
        </div>

        <div className="auth-right">
          <form className="auth-card" onSubmit={handleAuth}>
            <div className="mobile-brand">
              <Sprout size={24} /> KebunRuang
            </div>

            <span className="eyebrow">
              {authMode === 'login' ? 'SENANG MELIHATMU KEMBALI' : 'MULAI PERJALANANMU'}
            </span>
            <h2>
              {authMode === 'login' ? 'Selamat datang!' : 'Buat akun baru'}
            </h2>
            <p className="auth-subtitle">
              {authMode === 'login'
                ? 'Masuk untuk melanjutkan merawat kebunmu.'
                : 'Daftar dan mulai kelola koleksi tanamanmu.'}
            </p>

            {error && <div className="alert alert-error"><AlertCircle size={17} />{error}</div>}
            {success && <div className="alert alert-success"><CircleCheck size={17} />{success}</div>}

            {authMode === 'register' && (
              <label className="field">
                <span>Nama lengkap</span>
                <div className="input-wrap">
                  <User size={18} />
                  <input
                    required
                    placeholder="Nama kamu"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  />
                </div>
              </label>
            )}

            <label className="field">
              <span>Email</span>
              <div className="input-wrap">
                <Mail size={18} />
                <input
                  required
                  type="email"
                  placeholder="nama@email.com"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                />
              </div>
            </label>

            <label className="field">
              <span>Password</span>
              <div className="input-wrap">
                <LockKeyhole size={18} />
                <input
                  required
                  type="password"
                  minLength={6}
                  placeholder="Masukkan password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                />
              </div>
            </label>

            <button className="primary-button auth-submit" disabled={authLoading}>
              {authLoading ? (
                <><LoaderCircle className="spin" size={18} /> Memproses...</>
              ) : (
                <>{authMode === 'login' ? 'Masuk ke akun' : 'Buat akun'} <ArrowRight size={18} /></>
              )}
            </button>

            <div className="auth-switch">
              {authMode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login');
                  setError('');
                  setSuccess('');
                }}
              >
                {authMode === 'login' ? 'Daftar sekarang' : 'Masuk'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><Sprout size={24} /></div>
          <span>KebunRuang</span>
        </div>

        <div className="sidebar-label">MENU UTAMA</div>

        <button
          className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => { setActivePage('dashboard'); setSidebarOpen(false); }}
        >
          <LayoutDashboard size={19} /> Dashboard
        </button>

        <button
          className={`nav-item ${activePage === 'plants' ? 'active' : ''}`}
          onClick={() => { setActivePage('plants'); setSidebarOpen(false); }}
        >
          <Leaf size={19} /> Koleksi Tanaman
          <span className="nav-count">{plants.length}</span>
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon"><Sun size={20} /></div>
            <strong>Tips hari ini</strong>
            <p>Tanaman yang sehat dimulai dari perhatian kecil setiap hari.</p>
          </div>

          <div className="profile">
            <div className="avatar">{(user?.name || user?.email || 'K').charAt(0).toUpperCase()}</div>
            <div className="profile-info">
              <strong>{user?.name || 'Pengguna'}</strong>
              <span>{user?.email || ''}</span>
            </div>
            <button className="icon-button logout-button" title="Keluar" onClick={logout}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setSidebarOpen(true)}>
            <Menu size={21} />
          </button>
          <div>
            <span className="topbar-date"><CalendarDays size={15} /> RUANG HIJAU PRIBADIMU</span>
          </div>
          <button className="icon-button refresh-button" onClick={() => loadPlants()} title="Muat ulang">
            <RefreshCw size={18} />
          </button>
        </header>

        <div className="page-container">
          {error && <div className="alert alert-error page-alert"><AlertCircle size={17} />{error}<button onClick={() => setError('')}><X size={16} /></button></div>}
          {success && <div className="alert alert-success page-alert"><CircleCheck size={17} />{success}<button onClick={() => setSuccess('')}><X size={16} /></button></div>}

          {activePage === 'dashboard' ? (
            <>
              <section className="welcome-section">
                <div>
                  <span className="eyebrow">DASHBOARD</span>
                  <h1>Halo, {user?.name?.split(' ')[0] || 'Pekebun'}! <span className="wave">🌱</span></h1>
                  <p>Bagaimana kabar tanamanmu hari ini?</p>
                </div>
                <button className="primary-button" onClick={openCreateForm}>
                  <Plus size={19} /> Tambah tanaman
                </button>
              </section>

              <section className="stats-grid">
                <StatCard icon={<TreeDeciduous size={22} />} label="Total tanaman" value={totalCount} detail="Koleksi tanamanmu" color="green" />
                <StatCard icon={<CircleCheck size={22} />} label="Tanaman sehat" value={healthyCount} detail="Tumbuh dengan baik" color="mint" />
                <StatCard icon={<Droplets size={22} />} label="Perlu disiram" value={wateringCount} detail="Jangan lupa airnya" color="blue" />
                <StatCard icon={<Flower2 size={22} />} label="Perlu perawatan" value={careCount} detail="Butuh perhatian lebih" color="orange" />
              </section>

              <section className="content-panel">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">KOLEKSI TERBARU</span>
                    <h2>Tanamanmu</h2>
                  </div>
                  <button className="text-button" onClick={() => setActivePage('plants')}>
                    Lihat semua <ArrowRight size={16} />
                  </button>
                </div>

                {loading ? (
                  <LoadingState />
                ) : plants.length === 0 ? (
                  <EmptyState onAdd={openCreateForm} />
                ) : (
                  <div className="plant-grid">
                    {plants.slice(0, 3).map((plant) => (
                      <PlantCard key={plant.id} plant={plant} onEdit={openEditForm} onDelete={deletePlant} />
                    ))}
                  </div>
                )}
              </section>

              <section className="quote-banner">
                <div className="quote-icon"><Sprout size={28} /></div>
                <div>
                  <span>SEBUAH PENGINGAT KECIL</span>
                  <p>“Merawat tanaman adalah belajar tentang kesabaran, pertumbuhan, dan kehidupan.”</p>
                </div>
              </section>
            </>
          ) : (
            <>
              <section className="welcome-section">
                <div>
                  <span className="eyebrow">KEBUN PRIBADIMU</span>
                  <h1>Koleksi tanaman</h1>
                  <p>Kelola dan pantau semua tanaman kesayanganmu.</p>
                </div>
                <button className="primary-button" onClick={openCreateForm}>
                  <Plus size={19} /> Tambah tanaman
                </button>
              </section>

              <section className="content-panel plants-panel">
                <div className="toolbar">
                  <div className="search-box">
                    <Search size={18} />
                    <input
                      placeholder="Cari nama, kategori, atau lokasi..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && <button onClick={() => setSearch('')}><X size={16} /></button>}
                  </div>
                  <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="SEMUA">Semua status</option>
                    {STATUS_OPTIONS.map((item) => (
                      <option key={item.value} value={item.value}>{item.label}</option>
                    ))}
                  </select>
                </div>

                {loading ? (
                  <LoadingState />
                ) : filteredPlants.length === 0 ? (
                  <EmptyState onAdd={openCreateForm} isSearch={plants.length > 0} />
                ) : (
                  <div className="plant-grid">
                    {filteredPlants.map((plant) => (
                      <PlantCard key={plant.id} plant={plant} onEdit={openEditForm} onDelete={deletePlant} />
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
          <footer className="page-footer">Dibuat dengan <span>♥</span> untuk ruang hijau yang lebih baik.</footer>
        </div>
      </main>

      {showForm && (
        <div className="modal-backdrop" onMouseDown={(e) => {
          if (e.target === e.currentTarget) setShowForm(false);
        }}>
          <form className="plant-modal" onSubmit={savePlant}>
            <div className="modal-heading">
              <div>
                <span className="eyebrow">{editingPlant ? 'PERBARUI KOLEKSI' : 'TANAMAN BARU'}</span>
                <h2>{editingPlant ? 'Edit tanaman' : 'Tambah tanaman'}</h2>
              </div>
              <button type="button" className="icon-button" onClick={() => setShowForm(false)}><X size={21} /></button>
            </div>

            <div className="modal-fields">
              <label className="field">
                <span>Nama tanaman *</span>
                <input required value={plantForm.name} onChange={(e) => setPlantForm({ ...plantForm, name: e.target.value })} placeholder="Contoh: Monstera" />
              </label>

              <label className="field">
                <span>Nama ilmiah</span>
                <input value={plantForm.scientific} onChange={(e) => setPlantForm({ ...plantForm, scientific: e.target.value })} placeholder="Contoh: Monstera deliciosa" />
              </label>

              <div className="form-row">
                <label className="field">
                  <span>Kategori *</span>
                  <select required value={plantForm.category} onChange={(e) => setPlantForm({ ...plantForm, category: e.target.value })}>
                    <option>Hias</option>
                    <option>Buah</option>
                    <option>Sayuran</option>
                    <option>Herbal</option>
                    <option>Sukulen</option>
                    <option>Lainnya</option>
                  </select>
                </label>

                <label className="field">
                  <span>Lokasi *</span>
                  <input required value={plantForm.location} onChange={(e) => setPlantForm({ ...plantForm, location: e.target.value })} placeholder="Contoh: Teras" />
                </label>
              </div>

              <div className="form-row">
                <label className="field">
                  <span>Jadwal siram (hari) *</span>
                  <input required type="number" min="1" value={plantForm.wateringDays} onChange={(e) => setPlantForm({ ...plantForm, wateringDays: e.target.value })} />
                </label>

                <label className="field">
                  <span>Terakhir disiram</span>
                  <input type="date" value={plantForm.lastWatered} onChange={(e) => setPlantForm({ ...plantForm, lastWatered: e.target.value })} />
                </label>
              </div>

              <label className="field">
                <span>Status tanaman</span>
                <select value={plantForm.status} onChange={(e) => setPlantForm({ ...plantForm, status: e.target.value })}>
                  {STATUS_OPTIONS.map((item) => (
                    <option key={item.value} value={item.value}>{item.label}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Catatan</span>
                <textarea rows="3" value={plantForm.notes} onChange={(e) => setPlantForm({ ...plantForm, notes: e.target.value })} placeholder="Tambahkan catatan perawatan..." />
              </label>
            </div>

            {error && <div className="alert alert-error"><AlertCircle size={17} />{error}</div>}

            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Batal</button>
              <button type="submit" className="primary-button" disabled={saving}>
                {saving ? <><LoaderCircle className="spin" size={17} /> Menyimpan...</> : <><Plus size={17} /> Simpan tanaman</>}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, detail, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-detail">{detail}</div>
    </div>
  );
}

function PlantCard({ plant, onEdit, onDelete }) {
  const statusClass = plant.status?.toLowerCase() || 'sehat';

  return (
    <article className="plant-card">
      <div className={`plant-illustration ${statusClass}`}>
        <div className="plant-art-circle"><Sprout size={53} strokeWidth={1.3} /></div>
        <span className={`status-badge ${statusClass}`}>
          {getStatusLabel(plant.status)}
        </span>
      </div>
      <div className="plant-card-body">
        <div className="plant-category">{plant.category || 'Tanaman'}</div>
        <h3>{plant.name}</h3>
        <p className="scientific-name">{plant.scientific || 'Nama ilmiah belum diisi'}</p>
        <div className="plant-meta">
          <span><MapPin size={15} /> {plant.location}</span>
          <span><Droplets size={15} /> Tiap {plant.wateringDays} hari</span>
        </div>
        {plant.notes && <p className="plant-notes">{plant.notes}</p>}
        <div className="plant-card-actions">
          <button className="edit-action" onClick={() => onEdit(plant)}><Pencil size={15} /> Edit</button>
          <button className="delete-action" onClick={() => onDelete(plant)}><Trash2 size={15} /> Hapus</button>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ onAdd, isSearch = false }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Sprout size={38} /></div>
      <h3>{isSearch ? 'Tanaman tidak ditemukan' : 'Kebunmu masih kosong'}</h3>
      <p>
        {isSearch
          ? 'Coba ubah kata kunci atau filter status.'
          : 'Yuk, mulai dengan menambahkan tanaman pertamamu!'}
      </p>
      {!isSearch && <button className="primary-button" onClick={onAdd}><Plus size={17} /> Tambah tanaman</button>}
    </div>
  );
}

function LoadingState() {
  return (
    <div className="loading-state">
      <LoaderCircle className="spin" size={28} />
      <span>Memuat data tanaman...</span>
    </div>
  );
}

export default App;