import { NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./Page/Dashboard";
import Home from "./Page/Home";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? "bg-indigo-600 text-white shadow-sm"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
  }`;

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-lg font-black text-white shadow-lg shadow-indigo-200">
              D
            </span>
            <div>
              <p className="font-bold leading-tight text-slate-950">DeepCode</p>
              <p className="text-xs text-slate-500">Analytics workspace</p>
            </div>
          </NavLink>

          <nav className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1">
            <NavLink to="/" end className={navLinkClass}>
              Trang chủ
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="*"
          element={
            <main className="grid min-h-[70vh] place-items-center px-6 text-center">
              <div>
                <p className="text-7xl font-black text-indigo-600">404</p>
                <h1 className="mt-4 text-2xl font-bold">Không tìm thấy trang</h1>
                <NavLink
                  to="/"
                  className="mt-6 inline-flex rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-700"
                >
                  Về trang chủ
                </NavLink>
              </div>
            </main>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
