import { useState } from 'react';
import { Play } from 'lucide-react';

/** Shows a thumbnail first and loads the YouTube player only when asked. */
export default function VideoEmbed({ video }) {
  const [playing, setPlaying] = useState(false);
  if (!video?.youtubeId) return null;
  const title = video.title || 'Just Pharmacology lesson video';

  return (
    <div className="video-wrap">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className="video-facade" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="video-facade-play"><Play size={26} fill="currentColor" /></span>
        </button>
      )}
    </div>
  );
}
