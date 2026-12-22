
import { useEffect, useState } from 'react';
import { api } from './services/api';

type User = { id: string; name: string; email: string };

type Order = {
  id: string;
  customer: string;
  service: string;
  weightKg: number;
  pricePerKg: number;
  totalPrice: number;
  status: 'MENUNGGU' | 'DIPROSES' | 'SELESAI' | 'DIAMBIL';
  notes?: string;
};

export default function App() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [customer, setCustomer] = useState('');
  const [service, setService] = useState('Cuci Kering');
  const [weightKg, setWeightKg] = useState(1);
  const [pricePerKg, setPricePerKg] = useState(7000);
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');

  async function loadOrders() {
    const data = await api('/orders');
    setOrders(data);
  }

  useEffect(() => {
    if (localStorage.getItem('laundryku_token')) {
      api('/auth/me')
        .then((data) => {
          setUser(data.user ?? data);
          return loadOrders();
        })
        .catch(() => {
          localStorage.removeItem('laundryku_token');
        });
    }
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('Memproses...');

    try {
      if (mode === 'register') {
        await api('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password }),
        });
        setMessage('Registrasi berhasil. Silakan login.');
        setMode('login');
      } else {
        const result = await api('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });

        localStorage.setItem('laundryku_token', result.accessToken);
        setUser(result.user);
        await loadOrders();
        setMessage('Login berhasil.');
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Terjadi kesalahan');
    }
  }

  async function addOrder(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api('/orders', {
        method: 'POST',
        body: JSON.stringify({
          customer,
          service,
          weightKg: Number(weightKg),
          pricePerKg: Number(pricePerKg),
          notes,
        }),
      });

      setCustomer('');
      setWeightKg(1);
      setNotes('');
      await loadOrders();
      setMessage('Pesanan berhasil ditambahkan.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Gagal menambah pesanan');
    }
  }

  async function updateStatus(id: string, status: Order['status']) {
    try {
      await api(`/orders/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      await loadOrders();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Gagal mengubah status');
    }
  }

  async function deleteOrder(id: string) {
    if (!window.confirm('Hapus pesanan ini?')) return;

    try {
      await api(`/orders/${id}`, { method: 'DELETE' });
      await loadOrders();
      setMessage('Pesanan berhasil dihapus.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Gagal menghapus pesanan');
    }
  }

  function logout() {
    localStorage.removeItem('laundryku_token');
    setUser(null);
    setOrders([]);
    setMessage('Anda telah logout.');
  }

  const rupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <main className="shell">
      <header>
        <div className="logo">LK</div>
        <div>
          <h1>LaundryKu</h1>
          <p>Solusi praktis untuk urusan laundry.</p>
        </div>
      </header>

      {!user ? (
        <section className="panel">
          <div className="tabs">
            <button onClick={() => setMode('login')}>Login</button>
            <button onClick={() => setMode('register')}>Daftar</button>
          </div>

          <h2>{mode === 'login' ? 'Masuk ke akun' : 'Buat akun LaundryKu'}</h2>

          <form onSubmit={submit}>
            {mode === 'register' && (
              <label>
                Nama
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
            )}

            <label>
              Email
              <input type="email" value={email}
                onChange={(e) => setEmail(e.target.value)} required />
            </label>

            <label>
              Password
              <input type="password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8} required />
            </label>

            <button className="primary" type="submit">
              {mode === 'login' ? 'Login' : 'Daftar'}
            </button>
          </form>
        </section>
      ) : (
        <>
          <section className="panel">
            <div className="dashboard-head">
              <div>
                <h2>Halo, {user.name}!</h2>
                <p>Dashboard pengelolaan pesanan laundry.</p>
              </div>
              <button onClick={logout}>Keluar</button>
            </div>

            <div className="stats">
              <div><strong>{orders.length}</strong><span>Total Pesanan</span></div>
              <div><strong>{orders.filter(o => o.status === 'MENUNGGU').length}</strong><span>Menunggu</span></div>
              <div><strong>{orders.filter(o => o.status === 'DIPROSES').length}</strong><span>Diproses</span></div>
              <div><strong>{orders.filter(o => o.status === 'SELESAI').length}</strong><span>Selesai</span></div>
            </div>
          </section>

          <section className="panel">
            <h2>Tambah Pesanan</h2>
            <form onSubmit={addOrder}>
              <label>Nama Pelanggan
                <input value={customer} onChange={e => setCustomer(e.target.value)} required />
              </label>

              <label>Layanan
                <select value={service} onChange={e => setService(e.target.value)}>
                  <option>Cuci Kering</option>
                  <option>Cuci Setrika</option>
                  <option>Setrika Saja</option>
                  <option>Express</option>
                </select>
              </label>

              <label>Berat (kg)
                <input type="number" min="0.1" step="0.1"
                  value={weightKg} onChange={e => setWeightKg(Number(e.target.value))} required />
              </label>

              <label>Harga per kg (Rp)
                <input type="number" min="1"
                  value={pricePerKg} onChange={e => setPricePerKg(Number(e.target.value))} required />
              </label>

              <label>Catatan
                <input value={notes} onChange={e => setNotes(e.target.value)} />
              </label>

              <p><strong>Total: {rupiah(weightKg * pricePerKg)}</strong></p>
              <button className="primary" type="submit">Simpan Pesanan</button>
            </form>
          </section>

          <section className="panel">
            <h2>Daftar Pesanan</h2>

            {orders.length === 0 ? (
              <p>Belum ada pesanan. Silakan tambahkan pesanan baru.</p>
            ) : (
              orders.map(order => (
                <article className="order" key={order.id}>
                  <h3>{order.customer}</h3>
                  <p>{order.service} · {order.weightKg} kg</p>
                  <p><strong>{rupiah(order.totalPrice)}</strong></p>

                  <label>Status
                    <select value={order.status}
                      onChange={e => updateStatus(order.id, e.target.value as Order['status'])}>
                      <option value="MENUNGGU">Menunggu</option>
                      <option value="DIPROSES">Diproses</option>
                      <option value="SELESAI">Selesai</option>
                      <option value="DIAMBIL">Diambil</option>
                    </select>
                  </label>

                  <button onClick={() => deleteOrder(order.id)}>Hapus</button>
                </article>
              ))
            )}
          </section>
        </>
      )}

      <p className="message">{message}</p>
      <footer>LaundryKu · Manajemen layanan laundry</footer>
    </main>
  );
}
