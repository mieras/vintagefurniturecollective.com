import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function initHorizontalScroll() {
  let allowScroll = true;
  let scrollTimeout = gsap.delayedCall(1, () => allowScroll = true).pause();
  let currentIndex = 0;

  let intentObserver = ScrollTrigger.observe({
    type: "wheel,touch",
    onUp: () => allowScroll && gotoPanel(currentIndex - 1, false),
    onDown: () => allowScroll && gotoPanel(currentIndex + 1, true),
    tolerance: 10,
    preventDefault: true,
    onEnable(self) {
      allowScroll = false;
      scrollTimeout.restart(true);
      let savedScroll = self.scrollY();
      self._restoreScroll = () => self.scrollY(savedScroll);
      document.addEventListener("scroll", self._restoreScroll, {passive: false});
    },
    onDisable: self => document.removeEventListener("scroll", self._restoreScroll)
  });
  intentObserver.disable();

  let mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    let horizontalSections = gsap.utils.toArray(".horizontal .panel");
    gsap.to(horizontalSections, {
      xPercent: -100 * (horizontalSections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: '.horizontal',
        pin: true,
        scrub: 1,
        end: "+=2500",
        markers: false,
      }
    });

    return () => {
      // Cleanup code here
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  });
}

export function initFaqGsap() {
  const faqCards = document.querySelectorAll(".faq__wrapper > *");
  gsap.from(faqCards, {
    opacity: 0,
    y: 10,
    stagger: 0.15,
    duration: 0.25,
    ease: "power2.out",
    delay: 0.2,
    scrollTrigger: {
      trigger: faqCards[0],
      start: "top 90%",
      end: "top 90%",
      toggleActions: "play none none reset",
    },
  });
}

export function initImageZoom() {
  const images = document.querySelectorAll(".feature__image");
  images.forEach(image => {
    gsap.to(image, {
      scale: 1.2,
      scrollTrigger: {
        trigger: image,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  });
}
