import { useEffect, useRef, useState } from 'react';
import type { Project } from '../lib/projects';
import Cover from './Cover';
import './ResearchCarousel.css';

const INTERVAL = 7000;

const icons = {
  previous: 'M12 4 L6 10 L12 16',
  next: 'M8 4 L14 10 L8 16',
  pause: 'M7 4 L7 16 M13 4 L13 16',
  play: 'M6 4 L15 10 L6 16 Z',
};

interface ControlProps {
  label: string;
  icon: keyof typeof icons;
  onClick: () => void;
}

function Control({ label, icon, onClick }: ControlProps) {
  return (
    <button type="button" className="carousel-control" aria-label={label} onClick={onClick}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d={icons[icon]} />
      </svg>
    </button>
  );
}

export default function ResearchCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const held = useRef(false);
  const count = projects.length;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => reduced.matches && setPlaying(false);
    update();
    reduced.addEventListener('change', update);
    return () => reduced.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = setInterval(() => {
      if (!held.current && !document.hidden) setIndex((i) => (i + 1) % count);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [playing, count]);

  const show = (next: number) => {
    setPlaying(false);
    setIndex((next + count) % count);
  };

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Research projects"
      onPointerEnter={(event) => (held.current = event.pointerType === 'mouse')}
      onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)}
      onBlur={() => (held.current = false)}
    >
      <div className="slides" aria-live={playing ? 'off' : 'polite'}>
        {projects.map((project, i) => (
          <article key={project.id} className={i === index ? 'slide active' : 'slide'} aria-hidden={i !== index}>
            <Cover cover={project.cover} sizes="(max-width: 860px) 90vw, 640px" />
            <div>
              <h3>
                <a href={project.url}>{project.title}</a>
              </h3>
              <p className="muted">
                {project.place}, {project.when}
              </p>
              <p>{project.summary}</p>
            </div>
          </article>
        ))}
      </div>
      {count > 1 && (
        <div className="carousel-nav">
          <div className="carousel-tabs">
            {projects.map((project, i) => (
              <button key={project.id} type="button" aria-pressed={i === index} onClick={() => show(i)}>
                {project.shortTitle}
              </button>
            ))}
          </div>
          <div className="carousel-controls">
            <Control label="Previous project" icon="previous" onClick={() => show(index - 1)} />
            <Control
              label={playing ? 'Pause rotation' : 'Start rotation'}
              icon={playing ? 'pause' : 'play'}
              onClick={() => setPlaying(!playing)}
            />
            <Control label="Next project" icon="next" onClick={() => show(index + 1)} />
          </div>
        </div>
      )}
    </div>
  );
}
