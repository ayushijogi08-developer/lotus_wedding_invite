import { useRef, useState } from 'react';
import { OpeningScreen } from './components/OpeningScreen';
import { PondShell } from './components/PondShell';
import { HeroLotusSection } from './components/sections/HeroLotusSection';
import { FamilyBlessingsSection } from './components/sections/FamilyBlessingsSection';
import { CoupleSection } from './components/sections/CoupleSection';
import { StorySection } from './components/sections/StorySection';
import { GallerySection } from './components/sections/GallerySection';
import { SaveTheDateCountdownSection } from './components/sections/SaveTheDateCountdownSection';
import { EventsSection } from './components/sections/EventsSection';
import { RsvpSection } from './components/sections/RsvpSection';
import { ClosingSection } from './components/sections/ClosingSection';
import type { Language } from './data/invite';
import { ambientAudio } from './utils/ambientMusic';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isOpened, setIsOpened] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => ambientAudio.isMuted());
  const scrollContainerRef = useRef<HTMLElement>(null);

  const handleToggleLanguage = () => {
    const savedScrollTop = scrollContainerRef.current?.scrollTop ?? 0;
    setLang((prev) => (prev === 'en' ? 'mr' : 'en'));
    window.requestAnimationFrame(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({
          top: savedScrollTop,
          behavior: 'instant' as ScrollBehavior,
        });
      }
    });
  };

  const handleToggleMusic = () => {
    const nextMuted = ambientAudio.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleOpenComplete = () => {
    setIsOpened(true);
    setIsMuted(ambientAudio.isMuted());
  };

  return (
    <PondShell
      lang={lang}
      isOpened={isOpened}
      onToggleLanguage={handleToggleLanguage}
      isMuted={isMuted}
      onToggleMusic={handleToggleMusic}
      scrollContainerRef={scrollContainerRef}
    >
      {!isOpened && (
        <OpeningScreen
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
          onComplete={handleOpenComplete}
        />
      )}

      <HeroLotusSection lang={lang} isOpened={isOpened} />
      <FamilyBlessingsSection lang={lang} />
      <CoupleSection lang={lang} />
      <StorySection lang={lang} />
      <GallerySection lang={lang} />
      <SaveTheDateCountdownSection lang={lang} />
      <EventsSection lang={lang} />
      <RsvpSection lang={lang} />
      <ClosingSection lang={lang} />
    </PondShell>
  );
}

export default App;
