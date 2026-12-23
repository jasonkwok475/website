import type { Cover as CoverData } from '../lib/projects';

interface Props {
  cover: CoverData;
  sizes?: string;
}

export default function Cover({ cover, sizes = '(max-width: 700px) 90vw, 520px' }: Props) {
  if (cover.svg) return <div className="cover" dangerouslySetInnerHTML={{ __html: cover.svg }} />;
  return (
    <div className="cover">
      {cover.src && <img src={cover.src} srcSet={cover.srcSet} sizes={sizes} alt={cover.alt} loading="lazy" />}
    </div>
  );
}
