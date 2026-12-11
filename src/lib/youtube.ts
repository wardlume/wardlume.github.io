// YouTube URLs for the click-to-play players. The embed uses the
// privacy-enhanced domain and is only created after the visitor clicks play.
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export function playerFrame(id: string, title: string): HTMLIFrameElement {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
  f.title = title;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  return f;
}
