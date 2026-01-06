const { useState, useEffect } = React;
// Supabase client will be initialized here later with keys from user
// const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

function App() {
    const [view, setView] = useState('login'); // 'login', 'admin', 'engineer'
    const [user, setUser] = useState(null);

    // Mock Login for now until Supabase is fully configured
    const handleLogin = (role) => {
        setUser({ role });
        setView(role === 'admin' ? 'admin' : 'engineer');
    };

    const handleLogout = () => {
        setUser(null);
        setView('login');
    };

    return (
        <div className="min-h-screen flex flex-col">
            <nav className="bg-white shadow p-4 flex justify-between items-center">
                <div className="text-xl font-bold text-primary">Laser Gulf PPM</div>
                {user && (
                    <button onClick={handleLogout} className="text-sm text-slate-500 hover:text-red-500">
                        Logout
                    </button>
                )}
            </nav>
            
            <main className="flex-grow p-6">
                {view === 'login' && <LoginView onLogin={handleLogin} />}
                {view === 'admin' && <AdminDashboard />}
                {view === 'engineer' && <EngineerDashboard />}
            </main>
        </div>
    );
}

function LoginView({ onLogin }) {
    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg mt-10">
            <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
            <div className="space-y-4">
                <button onClick={() => onLogin('engineer')} className="w-full bg-primary text-white py-2 rounded hover:bg-blue-800 transition">
                    Login as Engineer (Demo)
                </button>
                <button onClick={() => onLogin('admin')} className="w-full border border-slate-300 py-2 rounded hover:bg-slate-50 transition">
                    Login as Admin (Demo)
                </button>
            </div>
        </div>
    );
}

function AdminDashboard() {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
            <p>Here you will manage centers and templates.</p>
            {/* CRUD for Centers will go here */}
        </div>
    );
}

function EngineerDashboard() {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Engineer Dashboard</h2>
            <p>Select a center and fill out the report below.</p>
            {/* Report Form will go here */}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
