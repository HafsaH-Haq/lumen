import Hero from './components/Hero';
import Delay from './components/Delay';
import ReadingLight from './components/ReadingLight';
import SkyRewound from './components/SkyRewound';
import Sources from './components/Sources';
import Closing from './components/Closing';
import SpaceshipCursor from './components/SpaceshipCursor';
import './index.css';

export default function App() {
  return (
    <main>
      <SpaceshipCursor />
      <Hero />
      <Delay />
      <ReadingLight />
      <SkyRewound />
      <Sources />
      <Closing />
    </main>
  );
}