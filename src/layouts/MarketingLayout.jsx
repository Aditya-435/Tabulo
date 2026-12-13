import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/landing/Navbar';
import { Footer } from '../components/landing/Footer';

export function MarketingLayout() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main" className="page-enter">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
