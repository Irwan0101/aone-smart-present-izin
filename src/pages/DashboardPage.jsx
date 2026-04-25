import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, FileText, CheckCircle2, Loader2, Clock } from 'lucide-react';
import { supabase } from '../supabaseClient';
import notifSound from '../assets/sounds/notif.mp3';
import toast from 'react-hot-toast';
export default function DashboardPage({ user, onLogout, onOpenForm, refreshTrigger }) {
    const [stats, setStats] = useState({ izin: 0, sakit: 0 });
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleUserFirstInteraction = () => {
        const audio = new Audio(notifSound);
        audio.muted = true; // Putar tanpa suara dulu
        audio.play().then(() => {
            audio.pause(); // Matikan lagi
            audio.muted = false; // Sekarang browser sudah mengizinkan suara untuk seterusnya
        });

        // Hapus event listener setelah sekali klik
        window.removeEventListener('click', handleUserFirstInteraction);
    };
    useEffect(() => {
        if (!user) return;

        // 1. Ambil data awal saat masuk dashboard
        fetchData();

        // 2. Minta izin notifikasi status bar
        if ("Notification" in window && Notification.permission === "default") {
            Notification.requestPermission();
        }

        // 3. Pasang "Pancingan" Suara (Gunakan fungsi yang sudah kamu buat)
        window.addEventListener('click', handleUserFirstInteraction);

        // 4. Setup Realtime Listener
        const channel = supabase
            .channel('dashboard-realtime')
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'permission_requests',
                    filter: `student_nis=eq.${user.nis}`
                },
                (payload) => {
                    // Refresh list otomatis agar UI berubah (Pending -> Approved)
                    fetchData();

                    // Picu notifikasi suara & status bar
                    if (payload.new.status === 'approved') {
                        triggerNotif("Disetujui");
                    } else if (payload.new.status === 'rejected') {
                        triggerNotif("Ditolak");
                    }
                }
            )
            .subscribe();

        // 5. Cleanup saat pindah halaman
        return () => {
            supabase.removeChannel(channel);
            window.removeEventListener('click', handleUserFirstInteraction);
        };
    }, [user?.nis, refreshTrigger]);

    const triggerNotif = () => {
        // 1. Mainkan Suara
        const audio = new Audio(notifSound);
        audio.play().catch(e => toast.error("Gagal memutar suara notifikasi: " + e.message));

        // 2. Munculkan di Status Bar HP
        if (Notification.permission === "granted") {
            navigator.serviceWorker.ready.then((registration) => {
                registration.showNotification("Izin Disetujui! ✅", {
                    body: "Alhamdulillah, pengajuan kamu sudah di-approve Admin.",
                    icon: "/logo192.png",
                    vibrate: [200, 100, 200], // Getar HP
                    tag: "update-status" // Biar notif tidak tumpang tindih
                });
            });
        }
    };
    const fetchData = async () => {
        setLoading(true);
        try {
            // Ambil data dari tabel pengajuan (antrean), bukan logs
            // console.log("Sedang mengambil data untuk NIS:", user.nis);
            const { data, error } = await supabase
                .from('permission_requests')
                .select('*')
                .eq('student_nis', user.nis)
                .order('created_at', { ascending: false });

            if (error) {
                // console.error("Error Select:", error.message);
                toast.error("Gagal mengambil data: " + error.message);
                return;
            }
            if (data) {
                // console.log("Data yang diterima:", data);
                setHistory(data);

                // Hitung statistik berdasarkan status 'approved' atau hitung semua pengajuan
                const jmlIzin = data.filter(item => item.type === 'izin').length;
                const jmlSakit = data.filter(item => item.type === 'sakit').length;

                setStats({ izin: jmlIzin, sakit: jmlSakit });
            }
        } catch (err) {
            console.error("Gagal mengambil data:", err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
            {/* Header */}
            <div className="bg-indigo-600 p-6 pt-12 rounded-b-[2.5rem] shadow-lg">
                <div className="flex justify-between items-start text-white">
                    <div>
                        <p className="text-indigo-100 text-sm">Selamat Datang,</p>
                        {/* Nama diambil dari database (prop user) */}
                        <h1 className="text-2xl font-bold text-white">{user?.name || 'Santri'}</h1>
                        <p className="text-[10px] text-indigo-200 opacity-80">NIS: {user?.nis}</p>
                    </div>
                    <button onClick={onLogout} className="text-[10px] bg-white/20 px-3 py-1 rounded-full text-white">Keluar</button>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white">
                        <p className="text-[10px] font-black opacity-70 uppercase">Total Izin</p>
                        <p className="text-2xl font-bold">{loading ? '...' : stats.izin}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white">
                        <p className="text-[10px] font-black opacity-70 uppercase">Total Sakit</p>
                        <p className="text-2xl font-bold">{loading ? '...' : stats.sakit}</p>
                    </div>
                </div>
            </div>

            {/* List Riwayat */}
            <div className="p-6 flex-1 overflow-y-auto">
                <h3 className="font-bold text-slate-800 mb-4">Riwayat Terbaru</h3>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                        <Loader2 className="animate-spin mb-2" />
                        <p className="text-xs">Memuat riwayat...</p>
                    </div>
                ) : history.length > 0 ? (
                    <div className="space-y-3 pb-24">
                        {history.map((item) => (
                            <div key={item.id} className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-4 ${item.type === 'sakit' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                                    <FileText size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold text-sm capitalize">{item.type}</h4>
                                        {/* Badge Status */}
                                        <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold uppercase ${item.status === 'approved' ? 'bg-emerald-100 text-emerald-600' :
                                            item.status === 'rejected' ? 'bg-rose-100 text-rose-600' : 'bg-slate-200 text-slate-500'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 line-clamp-1">{item.reason}</p>
                                </div>
                                {item.status === 'approved' ? (
                                    <CheckCircle2 size={18} className="text-emerald-500" />
                                ) : (
                                    <Clock size={18} className="text-slate-300" />
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                        <Clock className="mx-auto text-slate-300 mb-2" size={32} />
                        <p className="text-xs text-slate-400 font-medium">Belum ada riwayat izin/sakit.</p>
                    </div>
                )}
            </div>

            {/* Floating Action Button */}
            <button
                onClick={onOpenForm}
                className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 rounded-3xl shadow-2xl flex items-center justify-center text-white border-4 border-white z-10 active:scale-90 transition-transform"
            >
                <Plus size={32} />
            </button>
        </motion.div>
    );
}