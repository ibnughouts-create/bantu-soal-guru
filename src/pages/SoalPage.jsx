import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { daftarSoal } from '../dataSoal';

function SoalPage() {
  // 1. Ambil data dari localStorage saat aplikasi pertama kali dimuat
  const [soalList, setSoalList] = useState(() => {
    const savedSoal = localStorage.getItem('daftarSoal');
    return savedSoal ? JSON.parse(savedSoal) : daftarSoal;
  });

  const [pertanyaan, setPertanyaan] = useState('');

  // 2. Simpan ke localStorage setiap kali soalList berubah
  useEffect(() => {
    localStorage.setItem('daftarSoal', JSON.stringify(soalList));
  }, [soalList]);

  const tambahSoal = () => {
    if (pertanyaan.trim()) {
      const soalBaru = { id: Date.now(), pertanyaan, jawaban: 'Tunggu jawaban...' };
      setSoalList([...soalList, soalBaru]);
      setPertanyaan('');
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Daftar Soal</h1>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
        <input 
          className="border p-2 rounded w-full mb-4"
          placeholder="Masukkan pertanyaan baru..."
          value={pertanyaan}
          onChange={(e) => setPertanyaan(e.target.value)}
        />
        <button 
          onClick={tambahSoal}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Tambah Soal
        </button>
      </div>

      <div className="space-y-4">
        {soalList.map((soal) => (
          <div key={soal.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <p className="font-medium">{soal.pertanyaan}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <Link to="/" className="bg-gray-800 text-white px-6 py-2 rounded-lg">Kembali ke Dashboard</Link>
      </div>
    </div>
  );
}

export default SoalPage;