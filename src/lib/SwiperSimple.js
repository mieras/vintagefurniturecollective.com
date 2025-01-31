// import Swiper JS
import Swiper from 'swiper';
// import Swiper styles
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// YouTube API ready callback
window.onYouTubeIframeAPIReady = function () {
  console.log('YouTube Iframe API is ready');
};

document.addEventListener('DOMContentLoaded', function () {
  const swipers = document.querySelectorAll('.swiper-outer');

  swipers.forEach(function (comp, index) {
    
    // debug
    console.log('comp ', comp, 'index ', index);

    comp.querySelector('.swiper').classList.add('swiper-container-' + index);

    // Select navigation buttons and assign unique classes
    const nextButton = comp.querySelector('.swiper-button-next');
    const prevButton = comp.querySelector('.swiper-button-prev');
    if (nextButton) nextButton.classList.add('swiper-button-next-' + index);
    if (prevButton) prevButton.classList.add('swiper-button-prev-' + index);

    new Swiper('.swiper-container-' + index, {
      modules: [Navigation, Pagination],
      navigation: {
        nextEl: '.swiper-button-next-' + index,
        prevEl: '.swiper-button-prev-' + index,
      },
      slidesPerView: 1,
      spaceBetween: 0,
      direction: 'horizontal',
      loop: false,
      on: {
        // Pause videos when transitioning to a new slide
        transitionStart: function () {
          // Stop HTML video elements
          var videos = document.querySelectorAll('video');
          videos.forEach((video) => {
            video.pause();
            video.currentTime = 0; // Reset to the beginning
          });

          // Stop YouTube and Vimeo embeds
          var iframes = document.querySelectorAll('iframe');
          iframes.forEach((iframe) => {
            const src = iframe.src;

            if (src.includes('youtube.com') || src.includes('youtube-nocookie.com')) {
              if (!src.includes('enablejsapi=1')) {
                iframe.src += (iframe.src.includes('?') ? '&' : '?') + 'enablejsapi=1';
              }
              console.log('Pausing YouTube video:', src);
              iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
            }

            if (src.includes('vimeo.com')) {
              console.log('Pausing Vimeo video:', src);
              iframe.contentWindow.postMessage('{"method":"pause"}', '*');
            }
          });
        },
        transitionEnd: function () {
          var activeIndex = this.activeIndex;
          var activeSlide = document.getElementsByClassName('swiper-slide')[activeIndex];

          // HTML <video> elements
          var activeSlideVideo = activeSlide.querySelector('video');
          if (activeSlideVideo) {
            activeSlideVideo.play();
          }

          // YouTube and Vimeo iframes
          var iframe = activeSlide.querySelector('iframe');
          if (iframe) {
            const src = iframe.src;

            if (src.includes('youtube.com') || src.includes('youtube-nocookie.com')) {
              if (!src.includes('enablejsapi=1')) {
                iframe.src += (iframe.src.includes('?') ? '&' : '?') + 'enablejsapi=1';
              }
              console.log('Pausing YouTube video:', src);
              iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*')
            }

            if (src.includes('vimeo.com')) {
              iframe.contentWindow.postMessage('{"method":"play"}', '*');
            }
          }
        },
      },
    });
  });
});
