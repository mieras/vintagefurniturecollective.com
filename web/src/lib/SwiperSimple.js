//// filepath: /Users/maartenmieras/Dropbox/Work/Github/AmsterdamDesignCollective/web/src/lib/SwiperSimple.js
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { pauseAllVideos, playVideoInSlide } from './videoUtils';

document.addEventListener('DOMContentLoaded', () => {
  const swiperContainers = document.querySelectorAll('.swiper');

  swiperContainers.forEach((swiperEl, index) => {
    const outer = swiperEl.closest('.swiper-outer');
    const nextBtn = outer.querySelector('.swiper-button-next');
    const prevBtn = outer.querySelector('.swiper-button-prev');

    new Swiper(swiperEl, {
      modules: [Navigation],
      navigation: {
        nextEl: nextBtn,
        prevEl: prevBtn
      },
      on: {
        transitionStart: () => {
          pauseAllVideos();
        },
        transitionEnd: function () {
          const activeIndex = this.activeIndex;
          const activeSlide = swiperEl.querySelectorAll('.swiper-slide')[activeIndex];
          playVideoInSlide(activeSlide);
        }
      }
    });
  });
});