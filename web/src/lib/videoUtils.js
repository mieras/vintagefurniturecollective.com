export function pauseAllVideos() {
  // Stop HTML video-elementen
  const videos = document.querySelectorAll('video');
  videos.forEach((video) => {
    video.pause();
    video.currentTime = 0; // Reset naar het begin
  });

  // Stop YouTube en Vimeo embeds
  const iframes = document.querySelectorAll('iframe');
  iframes.forEach((iframe) => {
    const src = iframe.src;

    if (src.includes('youtube.com') || src.includes('youtube-nocookie.com')) {
      console.log('Pausing YouTube video:', src);
      iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    }

    if (src.includes('vimeo.com')) {
      console.log('Pausing Vimeo video:', src);
      iframe.contentWindow.postMessage('{"method":"pause"}', '*');
    }
  });
}

export function playVideoInSlide(slide) {
  console.log('Playing HTML video:', slide);
  // HTML <video> elementen
  const video = slide.querySelector('video');
  if (video) {
    console.log('Playing HTML video:', video.src);
    video.play();
  }

  // YouTube en Vimeo iframes
  const iframe = slide.querySelector('iframe');
  if (iframe) {
    const src = iframe.src;

    if (src.includes('youtube.com') || src.includes('youtube-nocookie.com')) {
      console.log('Playing YouTube video:', src);
      iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
    }

    if (src.includes('vimeo.com')) {
      console.log('Playing Vimeo video:', src);
      iframe.contentWindow.postMessage('{"method":"play"}', '*');
    }
  }
}