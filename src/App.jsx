import { MainLayout } from './components/layout/MainLayout';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { References } from './components/sections/References';
import { Contact } from './components/sections/Contact';
import './styles/globals.css';

function App() {
  return (
    <MainLayout>
      <Hero />
      <Services />
      <References />
      <Contact />
    </MainLayout>
  );
}

export default App
