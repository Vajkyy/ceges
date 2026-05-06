import { Navbar } from '../navbar/Navbar';
import { Footer } from '../sections/Footer';
import './MainLayout.css';

export const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};
