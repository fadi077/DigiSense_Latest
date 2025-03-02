// src/app/page.tsx (example)
import Header from './components/Header';
import Talk from './components/Talk';
import Expectations from './components/Expectations';
import Development from './components/Development';
import Industries from './components/Industries';
import Feedback from './components/Feedback';
import WhyChoose from './components/WhyChoose';
import FiverrProfileSection from './components/FiverrProfileSection';

export default function Home() {
  return (
    <>
      <Header />
      <WhyChoose />
      <FiverrProfileSection />
      <Development />
      <Industries />
      <Expectations />
      <Feedback />
      <Talk />
    </>
  );
}
