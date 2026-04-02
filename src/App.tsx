/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useCallback } from 'react';
import { toPng } from 'html-to-image';
import { 
  Download, 
  Palette, 
  User, 
  Trophy, 
  School, 
  Calendar, 
  PenTool,
  RefreshCcw,
  CheckCircle2,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
type TemplateId = 'playful' | 'elegant' | 'nature' | 'starry';

interface CertificateData {
  mainTitle: string;
  childName: string;
  awardTitle: string;
  schoolName: string;
  city: string;
  date: string;
  signatoryName: string;
  signatoryRole: string;
}

interface Logo {
  id: string;
  src: string;
  size: number;
}

// --- Constants ---
const TEMPLATES: Record<TemplateId, { name: string; color: string; bg: string; border: string }> = {
  playful: {
    name: 'Ceria (Playful)',
    color: 'text-pink-600',
    bg: 'bg-pink-50',
    border: 'border-pink-300'
  },
  elegant: {
    name: 'Elegan (Blue)',
    color: 'text-blue-700',
    bg: 'bg-blue-50',
    border: 'border-blue-300'
  },
  nature: {
    name: 'Alam (Green)',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-300'
  },
  starry: {
    name: 'Bintang (Yellow)',
    color: 'text-amber-700',
    bg: 'bg-amber-50',
    border: 'border-amber-300'
  }
};

export default function App() {
  const [data, setData] = useState<CertificateData>({
    mainTitle: 'Piagam Penghargaan',
    childName: 'Budi Santoso',
    awardTitle: 'Juara 1 Lomba Mewarnai',
    schoolName: 'TK Bunga Bangsa',
    city: 'Jakarta',
    date: '2 April 2026',
    signatoryName: 'Hj. Siti Aminah, S.Pd',
    signatoryRole: 'Kepala Sekolah'
  });

  const [template, setTemplate] = useState<TemplateId>('playful');
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [logos, setLogos] = useState<Logo[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  // --- Download Logic ---
  const downloadCertificate = useCallback(() => {
    if (certificateRef.current === null) return;
    setIsDownloading(true);

    toPng(certificateRef.current, { cacheBust: true, pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `Piagam-${data.childName.replace(/\s+/g, '-')}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Download failed', err);
      })
      .finally(() => {
        setIsDownloading(false);
      });
  }, [data.childName]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackgroundImage = () => {
    setBackgroundImage(null);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newLogo: Logo = {
          id: Math.random().toString(36).substr(2, 9),
          src: reader.result as string,
          size: 80,
        };
        setLogos(prev => [...prev, newLogo]);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = (id: string) => {
    setLogos(prev => prev.filter(logo => logo.id !== id));
  };

  const updateLogoSize = (id: string, size: number) => {
    setLogos(prev => prev.map(logo => logo.id === id ? { ...logo, size } : logo));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-600 font-medium text-sm mb-4"
        >
          <Palette size={16} />
          <span>PiaPaud - Pembuat Piagam Festival PAUD</span>
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-2">
          Rayakan Prestasi Si Kecil!
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Buat piagam penghargaan yang cantik dan ceria untuk anak-anak PAUD dalam hitungan detik.
        </p>
      </header>

      <main className="max-w-7xl mx-auto relative">
        {/* Sidebar Toggle Button (Floating when hidden) */}
        {!isSidebarVisible && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setIsSidebarVisible(true)}
            className="fixed left-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-white border border-slate-200 rounded-full shadow-lg text-pink-600 hover:bg-pink-50 transition-colors"
            title="Tampilkan Menu"
          >
            <PanelLeftOpen size={24} />
          </motion.button>
        )}

        <div className={cn(
          "grid grid-cols-1 gap-8 items-start transition-all duration-500",
          isSidebarVisible ? "lg:grid-cols-12" : "lg:grid-cols-1"
        )}>
          {/* Left Column: Form & Controls */}
          <AnimatePresence mode="wait">
            {isSidebarVisible && (
              <motion.div 
                initial={{ opacity: 0, x: -300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.4, ease: "circOut" }}
                className="lg:col-span-4 space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Pengaturan</h3>
                  <button 
                    onClick={() => setIsSidebarVisible(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 transition-colors"
                    title="Sembunyikan Menu"
                  >
                    <PanelLeftClose size={20} />
                  </button>
                </div>

                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <button 
              onClick={() => setIsFormVisible(!isFormVisible)}
              className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <PenTool size={20} className="text-pink-500" />
                Isi Data Piagam
              </h2>
              {isFormVisible ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
            </button>

            <AnimatePresence>
              {isFormVisible && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="px-6 pb-6 space-y-4 overflow-hidden"
                >
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        Judul Utama Piagam
                      </label>
                      <input
                        type="text"
                        name="mainTitle"
                        value={data.mainTitle}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                        placeholder="Contoh: Piagam Penghargaan"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <User size={14} /> Nama Anak
                      </label>
                      <input
                        type="text"
                        name="childName"
                        value={data.childName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                        placeholder="Contoh: Budi Santoso"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Trophy size={14} /> Kategori Penghargaan
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="awardTitle"
                          value={data.awardTitle}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                          placeholder="Contoh: Juara 1 Mewarnai"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <School size={14} /> Nama Sekolah / Lembaga
                      </label>
                      <input
                        type="text"
                        name="schoolName"
                        value={data.schoolName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                          Kota
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={data.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                          <Calendar size={14} /> Tanggal
                        </label>
                        <input
                          type="text"
                          name="date"
                          value={data.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Penandatangan
                        </label>
                        <input
                          type="text"
                          name="signatoryName"
                          value={data.signatoryName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                          placeholder="Nama Lengkap"
                        />
                      </div>
                      <input
                        type="text"
                        name="signatoryRole"
                        value={data.signatoryRole}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                        placeholder="Jabatan (Kepala Sekolah, dll)"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Template Selector */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <Palette size={20} className="text-blue-500" />
              Pilih Tema
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(TEMPLATES) as TemplateId[]).map((id) => (
                <button
                  key={id}
                  onClick={() => setTemplate(id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all",
                    template === id 
                      ? "border-pink-500 bg-pink-50" 
                      : "border-slate-100 hover:border-slate-200"
                  )}
                >
                  <div className={cn("w-full h-8 rounded-md", TEMPLATES[id].bg, "border", TEMPLATES[id].border)} />
                  <span className="text-xs font-medium">{TEMPLATES[id].name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Background Image Upload */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <ImageIcon size={20} className="text-emerald-500" />
              Gambar Latar (Opsional)
            </h2>
            <div className="space-y-3">
              {!backgroundImage ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <ImageIcon className="w-8 h-8 mb-2 text-slate-400" />
                    <p className="text-xs text-slate-500">Klik untuk upload gambar</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              ) : (
                <div className="relative group">
                  <img src={backgroundImage} alt="Background Preview" className="w-full h-32 object-cover rounded-xl border border-slate-200" />
                  <button 
                    onClick={removeBackgroundImage}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <RefreshCcw size={14} />
                  </button>
                  <p className="mt-2 text-center text-xs text-slate-400">Gambar latar aktif</p>
                </div>
              )}
            </div>
          </section>

          {/* Logo Upload Section */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Trophy size={20} className="text-amber-500" />
                Logo Sekolah / Acara
              </h2>
              <span className="text-xs font-medium px-2 py-1 bg-amber-50 text-amber-600 rounded-lg">
                {logos.length} Logo
              </span>
            </div>

            <div className="space-y-6">
              {/* Upload Button (Always visible to add more) */}
              <label className="flex flex-col items-center justify-center w-full h-20 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-slate-400" />
                  <p className="text-xs font-medium text-slate-500">Tambah Logo Baru</p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
              </label>

              {/* Logo List */}
              <div className="space-y-4">
                {logos.map((logo, index) => (
                  <div key={logo.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center p-1">
                          <img src={logo.src} alt={`Logo ${index + 1}`} className="max-w-full max-h-full object-contain" />
                        </div>
                        <span className="text-xs font-bold text-slate-500">Logo #{index + 1}</span>
                      </div>
                      <button 
                        onClick={() => removeLogo(logo.id)}
                        className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"
                        title="Hapus Logo"
                      >
                        <RefreshCcw size={14} />
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <span>Ukuran</span>
                        <span>{logo.size}px</span>
                      </div>
                      <input 
                        type="range" 
                        min="30" 
                        max="200" 
                        value={logo.size} 
                        onChange={(e) => updateLogoSize(logo.id, parseInt(e.target.value))}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <button
            onClick={downloadCertificate}
            disabled={isDownloading}
            className="w-full py-4 rounded-2xl bg-pink-600 text-white font-bold text-lg shadow-lg shadow-pink-200 hover:bg-pink-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isDownloading ? (
              <RefreshCcw size={20} className="animate-spin" />
            ) : (
              <Download size={20} />
            )}
            Download Piagam (.PNG)
          </button>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Right Column: Preview */}
    <div className={cn(
      "transition-all duration-500",
      isSidebarVisible ? "lg:col-span-8" : "lg:col-span-1 flex flex-col items-center"
    )}>
      <div className="w-full flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <ImageIcon size={20} className="text-slate-400" />
              Preview Piagam
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 size={14} className="text-green-500" />
              Siap Cetak
            </div>
          </div>

          {/* Certificate Canvas */}
          <div className="w-full overflow-x-auto pb-8 flex justify-center">
            <div 
              ref={certificateRef}
              className={cn(
                "relative w-[842px] h-[595px] flex-shrink-0 shadow-2xl p-12 flex flex-col items-center justify-between text-center overflow-hidden",
                TEMPLATES[template].bg
              )}
              style={{ 
                backgroundImage: backgroundImage 
                  ? `url(${backgroundImage})` 
                  : `radial-gradient(circle at 2px 2px, rgba(0,0,0,0.02) 1px, transparent 0)`,
                backgroundSize: backgroundImage ? 'cover' : '24px 24px',
                backgroundPosition: 'center'
              }}
            >
              {/* Decorative Borders */}
              <div className={cn("absolute inset-4 border-4 rounded-xl", TEMPLATES[template].border)} />
              <div className={cn("absolute inset-6 border-2 border-dashed rounded-lg opacity-50", TEMPLATES[template].border)} />
              
              {/* Corner Decorations */}
              <div className={cn("absolute top-0 left-0 w-32 h-32 rounded-br-full opacity-20", TEMPLATES[template].bg, "border-r-8 border-b-8", TEMPLATES[template].border)} />
              <div className={cn("absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-20", TEMPLATES[template].bg, "border-l-8 border-b-8", TEMPLATES[template].border)} />
              <div className={cn("absolute bottom-0 left-0 w-32 h-32 rounded-tr-full opacity-20", TEMPLATES[template].bg, "border-r-8 border-t-8", TEMPLATES[template].border)} />
              <div className={cn("absolute bottom-0 right-0 w-32 h-32 rounded-tl-full opacity-20", TEMPLATES[template].bg, "border-l-8 border-t-8", TEMPLATES[template].border)} />

              {/* Logos (Draggable) */}
              {logos.map((logo) => (
                <motion.div
                  key={logo.id}
                  drag
                  dragConstraints={certificateRef}
                  dragElastic={0.1}
                  dragMomentum={false}
                  initial={{ x: 0, y: 0 }}
                  className="absolute top-12 left-1/2 -translate-x-1/2 z-30 cursor-move active:scale-105"
                  style={{ width: logo.size, height: 'auto' }}
                >
                  <img 
                    src={logo.src} 
                    alt="Logo" 
                    className="w-full h-auto object-contain pointer-events-none" 
                    draggable="false"
                  />
                </motion.div>
              ))}

              {/* Content */}
              <div className="z-10 w-full h-full flex flex-col items-center justify-between py-8">
                <header className="space-y-2">
                  <motion.h3 
                    drag 
                    dragConstraints={certificateRef}
                    className={cn("text-5xl font-black uppercase tracking-[0.2em] cursor-move active:scale-105 transition-transform", TEMPLATES[template].color)}
                  >
                    {data.mainTitle || 'Piagam Penghargaan'}
                  </motion.h3>
                  <div className="w-48 h-1 bg-slate-300 mx-auto rounded-full" />
                  <motion.p 
                    drag 
                    dragConstraints={certificateRef}
                    className="text-slate-600 font-medium italic cursor-move"
                  >
                    Diberikan Kepada:
                  </motion.p>
                </header>

                <div className="space-y-4">
                  <motion.h4 
                    drag 
                    dragConstraints={certificateRef}
                    className="text-6xl font-serif font-bold text-slate-800 tracking-tight cursor-move"
                  >
                    {data.childName || 'Nama Anak'}
                  </motion.h4>
                  <div className="w-full max-w-lg h-0.5 bg-slate-200 mx-auto" />
                  <motion.p 
                    drag 
                    dragConstraints={certificateRef}
                    className="text-xl text-slate-600 cursor-move"
                  >
                    Atas prestasinya sebagai:
                  </motion.p>
                  <motion.div 
                    drag 
                    dragConstraints={certificateRef}
                    className={cn("text-3xl font-bold px-8 py-3 rounded-2xl inline-block cursor-move", TEMPLATES[template].bg, TEMPLATES[template].color, "border", TEMPLATES[template].border)}
                  >
                    {data.awardTitle || 'Kategori Penghargaan'}
                  </motion.div>
                </div>

                <div className="w-full px-12 flex items-end justify-between text-slate-700">
                  <motion.div 
                    drag 
                    dragConstraints={certificateRef}
                    className="text-left space-y-1 cursor-move"
                  >
                    <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Lembaga</p>
                    <p className="font-semibold">{data.schoolName || 'Nama Sekolah'}</p>
                  </motion.div>

                  <div className="flex flex-col items-center">
                    {/* Placeholder for Stamp/Seal */}
                    <motion.div 
                      drag 
                      dragConstraints={certificateRef}
                      className={cn("w-24 h-24 rounded-full border-4 border-double flex items-center justify-center mb-2 opacity-20 rotate-12 cursor-move", TEMPLATES[template].border)}
                    >
                      <Trophy size={40} className={TEMPLATES[template].color} />
                    </motion.div>
                    <motion.p 
                      drag 
                      dragConstraints={certificateRef}
                      className="text-sm cursor-move"
                    >
                      {data.city}, {data.date}
                    </motion.p>
                    <motion.div 
                      drag 
                      dragConstraints={certificateRef}
                      className="mt-4 space-y-0.5 cursor-move"
                    >
                      <p className="font-bold text-lg border-b-2 border-slate-300 px-4">{data.signatoryName || 'Nama Penandatangan'}</p>
                      <p className="text-sm text-slate-500">{data.signatoryRole || 'Jabatan'}</p>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 flex flex-col gap-3 max-w-2xl">
            <div className="flex items-start gap-3">
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                <PenTool className="text-blue-500 shrink-0 mt-1" size={18} />
              </motion.div>
              <p className="text-sm text-blue-700">
                <strong>Fitur Baru:</strong> Sekarang Anda bisa <strong>menggeser (drag)</strong> semua tulisan di piagam untuk menyesuaikan posisinya sesuai keinginan!
              </p>
            </div>
          </div>
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto mt-16 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
        &copy; 2026 PiaPaud -. Dibuat oleh Mextri untuk pemesan apilikasi web silahkan hubungi 082279088423.
      </footer>
    </div>
  );
}
