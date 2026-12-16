import { createRoot } from 'react-dom/client';
import BlurText from './blur-text.jsx';

const mount = document.getElementById('hero-blur-root');

if (mount) {
  createRoot(mount).render(
    <>
      <BlurText
        text="Make your website easier to find"
        effect="blur"
        animateBy="words"
        direction="top"
        staggerFrom="start"
        trigger="view"
        delay={200}
        stepDuration={0.35}
        blur={10}
        distance={50}
        className="hero-blur-text"
      />

      {' '}

      <span className="accent-underline">
        <BlurText
          text="on Google."
          effect="blur"
          animateBy="words"
          direction="top"
          staggerFrom="start"
          trigger="view"
          delay={200}
          stepDuration={0.35}
          blur={10}
          distance={50}
          className="hero-blur-text"
        />
      </span>
    </>
  );
}