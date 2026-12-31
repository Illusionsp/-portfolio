import { useCallback, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ProofBar from './components/ProofBar';
import Ticker from './components/Ticker';
import Work from './components/Work';
import Services from './components/Services';
import Approach from './components/Approach';
import Story from './components/Story';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AskWidget from './components/AskWidget';

export default function App() {
  const [askOpen, setAskOpen] = useState(false);
  const openAsk = useCallback(() => setAskOpen(true), []);
  const closeAsk = useCallback(() => setAskOpen(false), []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero onOpenAsk={openAsk} />
        <ProofBar />
        <Ticker />
        <Work />
        <Services />
        <Approach />
        <Story />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <AskWidget open={askOpen} onOpen={openAsk} onClose={closeAsk} />
    </>
  );
}
