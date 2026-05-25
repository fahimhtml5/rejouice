gsap.registerPlugin(ScrollTrigger);

function loaderAnimation() {
  let tl = gsap.timeline();
  tl.from("#loader h3", {
    opacity: 0,
    delay: 0.3,
    duration: 0.7,
    stagger: 0.3,
  });
  tl.to("#loader h3", {
    opacity: 0,
    duration: 0.7,
  });
  tl.to("#loader", {
    opacity: 0,
  });
  tl.to("#loader", {
    display: "none",
  });
}

function locoScroll() {
  const locoInstance = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
    tablet: { smooth: true },
    smartphone: { smooth: true },
  });

  locoInstance.on("scroll", (obj) => {
    ScrollTrigger.update();

    // back button
    const backBtn = document.querySelector("#back_btn");
    backBtn.style.display = obj.scroll.y > 400 ? "flex" : "none";
  });

  // back button click
  document.querySelector("#back_btn").addEventListener("click", () => {
    locoInstance.scrollTo(0);
  });

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoInstance.scrollTo(value, 0, 0)
        : locoInstance.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });

  ScrollTrigger.addEventListener("refresh", () => locoInstance.update());
  ScrollTrigger.refresh();

  return locoInstance;
}

function initMenuAnimation() {
  const menuBtn = document.querySelector(".main-menu button");
  const menuDiv = document.querySelector("#menu-overlay");

  let isOpen = false;

  // GSAP initial state
  gsap.set("#menu-overlay", { y: "-100%", opacity: 0 });

  menuBtn.addEventListener("click", () => {
    if (!isOpen) {
      // Open - bouncy animation
      gsap.to("#menu-overlay", {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.7)", // bouncy effect
      });
      isOpen = true;
    } else {
      // Close
      gsap.to("#menu-overlay", {
        y: "-100%",
        opacity: 0,
        duration: 0.6,
        ease: "back.in(1.7)",
      });
      isOpen = false;
    }
  });
}

function cursorEffect() {
  let page1Content = document.querySelector(".page1-content");
  let cursor = document.querySelector("#cursor");

  page1Content.addEventListener("mousemove", function (dets) {
    gsap.to(cursor, {
      x: dets.x,
      y: dets.y,
    });
  });

  page1Content.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 1,
      opacity: 1,
    });
  });
  page1Content.addEventListener("mouseleave", function () {
    gsap.to(cursor, {
      scale: 0,
      opacity: 0,
    });
  });
}

function page2Animation() {
  gsap.registerPlugin(SplitText, ScrollTrigger);

  const split = new SplitText(".page2-top h2", {
    type: "words",
  });

  gsap.from(split.words, {
    y: 120,
    opacity: 0,
    stagger: 0.04,
    duration: 1,
    scrollTrigger: {
      trigger: "#page2",
      scroller: "#main",
      start: "top 40%",
      end: "top 37%",
      scrub: 2,
    },
  });
}

function page3Effect() {
  const page3 = document.querySelector("#page3");
  const videoWrapper = document.querySelector("#videoWrapper");
  const hoverVideo = document.querySelector("#hoverVideo");
  const overlay = document.querySelector("#overlay");

  // mouse enter
  page3.addEventListener("mouseenter", () => {
    overlay.classList.add("active");

    hoverVideo.currentTime = 0;
    hoverVideo.play();

    gsap.to(videoWrapper, {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  });

  // mouse move
  page3.addEventListener("mousemove", (e) => {
    gsap.to(videoWrapper, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.2,
      ease: "power2.out",
    });
  });

  // mouse leave
  page3.addEventListener("mouseleave", () => {
    overlay.classList.remove("active");

    gsap.to(videoWrapper, {
      opacity: 0,
      scale: 0,
      duration: 0.35,
      ease: "power3.out",
    });

    hoverVideo.pause();
  });
}

function page4Video() {
  const videoContainers = document.querySelectorAll(".page4-content");

  videoContainers.forEach((elem) => {
    const video = elem.querySelector("video");
    video.loop = true;

    elem.addEventListener("mouseenter", () => {
      video.style.opacity = 1;
      video.style.transform = "scale(1)";
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    });

    elem.addEventListener("mouseleave", () => {
      video.style.opacity = 0;
      video.style.transform = "scale(0.9)";
      video.pause();
      video.currentTime = 0;
    });
  });
}

function page5Animation() {
  const mm = gsap.matchMedia();

  mm.add("(max-width: 575px)", () => {
    gsap.to(".btm5-video", {
      width: "100%",
      height: "55vh",
      ease: "none",
      scrollTrigger: {
        trigger: "#page5",
        scroller: "#main",
        start: "top 10%",
        end: "bottom 90%",
        scrub: 1.5,
      },
    });
  });

  mm.add("(min-width: 576px)", () => {
    gsap.to(".btm5-video", {
      width: "100%",
      height: "100vh",
      ease: "none",
      scrollTrigger: {
        trigger: "#page5",
        scroller: "#main",
        start: "top 10%",
        end: "bottom 90%",
        scrub: 1.5,
      },
    });
  });
}

function swiperAnimation() {
  let swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    spaceBetween: 25,

    loop: true,

    speed: 6000,
    freeMode: true,
    freeModeMomentum: false,

    grabCursor: true,

    autoplay: {
      delay: 1,
      disableOnInteraction: false,
    },
  });
}

function footerAnimation() {
  gsap.fromTo(
    ".footer-logo h1 span",
    {
      y: "-100%",
    },
    {
      y: "0%",
      stagger: 0.18,
      scrollTrigger: {
        trigger: ".footer-logo",
        scroller: "#main",
        start: "top 70%",
        end: "bottom 60%",
        scrub: 1,
      },
    },
  );
}


function imageStackAnimation() {

  const cards = gsap.utils.toArray(".img-scroll-card");

  cards.forEach((card, index) => {

    // first card skip
    if(index === 0) return;

    gsap.from(card, {
      yPercent: 100,
      ease: "none",
      scrollTrigger: {
        trigger: card,
        scroller: "#main", // locomotive main
        start: "top bottom",
        end: "top top",
        scrub: 1.5,
      }
    });

  });

}





document.fonts.ready.then(() => {
  locoScroll();
  // loaderAnimation();
  initMenuAnimation();
  cursorEffect();
  page2Animation();
  page3Effect();
  page4Video();
  page5Animation();
  swiperAnimation();
  footerAnimation();
  imageStackAnimation();
});