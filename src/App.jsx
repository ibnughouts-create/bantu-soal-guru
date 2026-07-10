import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Bantu Soal Guru</h1>
      </header>

      {/* Tambahkan link ini di bawah header */}
      <div className="mb-8">
        <Link to="/soal" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Lihat Daftar Soal
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-sm font-medium text-gray-500">Total Soal</h2>
          <p className="text-2xl font-semibold text-gray-900">128</p>
        </div>
      </div>
    </div>
  );
}

export default App;