import { useState } from 'react';
import { Play } from 'lucide-react';
import posterImage from '../../assets/images/es_intro_video_poster.jpg';

const videoId = 'ufTe_ST_idA';
const title = 'Edge Studio introduction video';

// Click-to-load: no connection to YouTube is made until the visitor chooses to play.
export function IntroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mt-16 aspect-video w-full overflow-hidden rounded-soft border border-grey-06 bg-grey-06/35">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-core-white"
          aria-label={`Play ${title} (loads from YouTube)`}
        >
          <img
            src={posterImage}
            alt=""
            loading="lazy"
            className="size-full object-cover"
          />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-core-black/80 text-core-white transition-colors duration-200 group-hover:bg-brand-02 group-hover:text-core-black">
            <Play size={28} className="ml-1" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
