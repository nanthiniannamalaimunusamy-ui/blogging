import { useSelector } from 'react-redux';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import Toast from './Toast.jsx';

export default function Layout({ children, onToggleTheme }) {
  const { toast } = useSelector(state => state.ui);
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <Navbar onToggleTheme={onToggleTheme} />
      <main className="mx-auto w-full max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:px-8">{children}</main>
      <Footer />
      {toast ? <Toast message={toast.message} type={toast.type} /> : null}
    </div>
  );
}
