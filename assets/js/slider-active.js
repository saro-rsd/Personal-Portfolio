(function ($) {
  "use strict";

  var slider = new Swiper(".brand-active", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    speed: 2500,
    autoplay: true,
    breakpoints: {
      380: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 5,
      },
      1600: {
        slidesPerView: 6,
      },
    },
  });

  var slider = new Swiper(".testimonial-active", {
    slidesPerView: 3,
    spaceBetween: 10,
    autoplay: true,
    speed: 1500,
    loop: true,
    breakpoints: {
      1200: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 1,
      },
      0: {
        slidesPerView: 1,
      },
    },
    navigation: {
      nextEl: ".slider-next",
      prevEl: ".slider-prev",
    },
  });

  var slider = new Swiper(".service-active", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    speed: 3500,
    autoplay: true,
    pagination: {
      el: "#paginations",
      type: "custom",
      renderCustom: function (swiper, current, total) {
        return `[${current}/${total}]`;
      },
    },
  });

  if ($(".marquee_left").length) {
    $(".marquee_left").marquee({
      speed: 50,
      gap: 0,
      delayBeforeStart: 0,
      direction: $("html").attr("dir") === "rtl" ? "right" : "left",
      duplicated: true,
      pauseOnHover: true,
      startVisible: true,
      direction: "left",
      loop: -1,
    });
  }
  var slider = new Swiper(".testimonial-three-active", {
    slidesPerView: 2,
    spaceBetween: 10,
    autoplay: true,
    speed: 1500,
    loop: true,
    breakpoints: {
      1200: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 1,
      },
      0: {
        slidesPerView: 1,
      },
    },
    navigation: {
      nextEl: ".slider-next",
      prevEl: ".slider-prev",
    },
  });
})(jQuery);
