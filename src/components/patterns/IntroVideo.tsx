import posterImage from '../../assets/images/es_intro_video_poster.jpg';
import introVideo from '../../assets/videos/es_intro_video.mp4';

export function IntroVideo() {
  return (
    <video
      className="block aspect-video w-full bg-core-black focus:outline-2 focus:-outline-offset-2 focus:outline-accent-on-dark"
      src={introVideo}
      poster={posterImage}
      preload="none"
      controls
      playsInline
      disablePictureInPicture
      controlsList="nodownload noplaybackrate noremoteplayback"
      aria-label="Edge Studio introduction video"
    />
  );
}
