export function LoginPage({ onLogin }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>Login Guru</h1>
      <button onClick={onLogin} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Masuk Sekarang
      </button>
    </div>
  );
}