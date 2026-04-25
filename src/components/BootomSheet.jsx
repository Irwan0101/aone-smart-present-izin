import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Camera, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient'; // Pastikan path benar
import toast from 'react-hot-toast';
const BottomSheet = ({ onClose, user }) => {
  const [type, setType] = useState('izin');
  const [reason, setReason] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  // Di dalam komponen BottomSheet
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImage) return toast.error("Harap unggah foto bukti!");
    const tglMulai = new Date(startDate);
    const tglSelesai = new Date(endDate);

    if (tglSelesai < tglMulai) {
        return toast.error("Tanggal selesai tidak boleh sebelum tanggal mulai!");
    }
    setLoading(true);
    try {
      // 1. Upload Gambar ke Supabase Storage
      const fileExt = selectedImage.name.split('.').pop();
      const fileName = `${Date.now()}_${user?.nis}.${fileExt}`;
      const filePath = `bukti-izin/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('permission_docs') // Pastikan Bucket ini sudah dibuat di Supabase & set Public
        .upload(filePath, selectedImage);

      if (uploadError) throw uploadError;

      // 2. Ambil URL Publik Gambar
      const { data: urlData } = supabase.storage
        .from('permission_docs')
        .getPublicUrl(filePath);

      // 3. Simpan data ke tabel permission_requests (Antrean Admin)
      const { error: insertError } = await supabase
        .from('permission_requests')
        .insert([{
          student_nis: user?.nis,
          student_name: user?.name,
          type: type,
          reason: reason,
          start_date: startDate,
          end_date: endDate,
          image_url: urlData.publicUrl,
          status: 'pending'
        }]);
      // console.log("Data yang dikirim:", {
      //   student_nis: user?.nis,
      //   student_name: user?.name,
      //   type: type,
      //   reason: reason,
      //   image_url: urlData.publicUrl,
      //   status: 'pending'
      // });
      if (insertError) throw insertError;

      toast.success(`Pengajuan ${type} berhasil dikirim! menunggu persetujuan Admin.`);
      onClose();
    } catch (err) {
      // console.error("Detail Error:", err);
      toast.error("Gagal: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      <motion.div
        initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 lg:left-1/2 lg:-translate-x-1/2 lg:max-w-md bg-white rounded-t-[3rem] z-50 p-8 shadow-2xl"
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-slate-800">Ajukan Pengajuan</h2>
          <button onClick={onClose} className="p-2 bg-slate-100 rounded-full text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* TOGGLE IZIN / SAKIT */}
          <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
            <button
              type="button"
              onClick={() => setType('izin')}
              disabled={loading}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${type === 'izin' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
            >
              Izin
            </button>
            <button
              type="button"
              onClick={() => setType('sakit')}
              disabled={loading}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${type === 'sakit' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400'}`}
            >
              Sakit
            </button>
          </div>
          {/* INPUT TANGGAL */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-2 uppercase">Mulai</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                disabled={loading}
                className="w-full p-3 bg-slate-50 rounded-xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 ml-2 uppercase">Selesai</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                disabled={loading}
                className="w-full p-3 bg-slate-50 rounded-xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              />
            </div>
          </div>
          <textarea
            placeholder={type === 'izin' ? "Alasan izin..." : "Sakit apa? (Contoh: Demam, Pusing)"}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            disabled={loading}
            className="w-full p-4 bg-slate-50 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none h-24 text-sm disabled:opacity-50"
            required
          />

          {/* UPLOAD FOTO SECTION */}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
            disabled={loading}
          />

          <div
            onClick={() => !loading && fileInputRef.current.click()}
            className={`p-4 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all ${selectedImage ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 text-slate-400'} ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {selectedImage ? (
              <>
                <CheckCircle2 size={24} className="mb-1 text-emerald-500" />
                <span className="text-[10px] font-bold text-emerald-600 uppercase text-center">
                  Foto Terpilih: {selectedImage.name.substring(0, 15)}...
                </span>
              </>
            ) : (
              <>
                <Camera size={24} className="mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-center">Klik untuk Foto Bukti (Surat/Wajah)</span>
              </>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${loading ? 'bg-slate-300' : (type === 'sakit' ? 'bg-rose-500 shadow-rose-100' : 'bg-indigo-600 shadow-indigo-100')} text-white`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                MENGIRIM...
              </>
            ) : (
              <>
                <Send size={18} />
                KIRIM SEKARANG
              </>
            )}
          </button>
        </form>
      </motion.div>
    </>
  );
};

export default BottomSheet;