/* -------------------------------------
               Prealoder
         -------------------------------------- */

$(window).on("load", function (event) {
  $(".js-preloader").delay(500).fadeOut(500);
});

/* -------------------------------------
          Language Dropdown
    -------------------------------------- */
$(".language-option").each(function () {
  var each = $(this);
  each
    .find(".lang-name")
    .html(each.find(".language-dropdown-menu a:nth-child(1)").text());
  var allOptions = $(".language-dropdown-menu").children("a");
  each.find(".language-dropdown-menu").on("click", "a", function () {
    allOptions.removeClass("selected");
    $(this).addClass("selected");
    $(this).closest(".language-option").find(".lang-name").html($(this).text());
  });
});
$(".user-option").on("click", function () {
  $(".user-menuitem").toggleClass("open");
});

$("select").on("change", function () {
  if ($(this).val()) $(this).css("color", "white");
  else $(this).css("color", "white");
});
/* -------------------------------------
          Mobile Topbar 
    -------------------------------------- */

$(".mobile-top-bar").on("click", function () {
  $(".header-top-right").addClass("open");
});
$(".close-header-top").on("click", function () {
  $(".header-top-right").removeClass("open");
});

/* -------------------------------------
          sticky Header
    -------------------------------------- */
var wind = $(window);
var sticky = $(".header-wrap");
wind.on("scroll", function () {
  var scroll = wind.scrollTop();
  if (scroll < 100) {
    sticky.removeClass("sticky");
  } else {
    sticky.addClass("sticky");
  }
});

/*---------------------------------
        Responsive mmenu
    ---------------------------------*/
$(".mobile-menu a").on("click", function () {
  $(".main-menu-wrap").addClass("open");
  $(".mobile-bar-wrap.style2 .mobile-menu").addClass("open");
});

$(".mobile_menu a").on("click", function () {
  $(this).parent().toggleClass("open");
  $(".main-menu-wrap").toggleClass("open");
});

$(".menu-close").on("click", function () {
  $(".main-menu-wrap").removeClass("open");
});
$(".mobile-top-bar").on("click", function () {
  $(".header-top").addClass("open");
});
$(".close-header-top button").on("click", function () {
  $(".header-top").removeClass("open");
});
var $offcanvasNav = $(".main-menu"),
  $offcanvasNavSubMenu = $offcanvasNav.find(".sub-menu");
$offcanvasNavSubMenu
  .parent()
  .prepend(
    '<span class="menu-expand"><i class="las la-angle-down"></i></span>'
  );

$offcanvasNavSubMenu.slideUp();

$offcanvasNav.on("click", "li a, li .menu-expand", function (e) {
  var $this = $(this);
  if ($this.attr("href") === "#" || $this.hasClass("menu-expand")) {
    e.preventDefault();
    if ($this.siblings("ul:visible").length) {
      $this.siblings("ul").slideUp("slow");
    } else {
      $this.closest("li").siblings("li").find("ul:visible").slideUp("slow");
      $this.siblings("ul").slideDown("slow");
    }
  }
  if (
    $this.is("a") ||
    $this.is("span") ||
    $this.attr("class").match(/\b(menu-expand)\b/)
  ) {
    $this.parent().toggleClass("menu-open");
  } else if (
    $this.is("li") &&
    $this.attr("class").match(/\b('has-children')\b/)
  ) {
    $this.toggleClass("menu-open");
  }
});
// GSAP
TweenMax.from(".home__title", 1, {
  delay: 0.2,
  opacity: 0,
  y: 20,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__description", 1, {
  delay: 0.3,
  opacity: 0,
  y: 20,
  ease: Expo.easeInOut,
});
TweenMax.from(".food-tablist, .food-tabcontent", 1, {
  delay: 0.4,
  opacity: 0,
  y: 20,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__liquid", 1, {
  delay: 0.7,
  opacity: 0,
  y: 200,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__juice-animate", 1, {
  delay: 1.2,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__apple1", 1, {
  delay: 1.5,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__apple2", 1, {
  delay: 1.6,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__leaf:nth-child(1)", 2, {
  delay: 1.3,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__leaf:nth-child(2)", 2, {
  delay: 1.4,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__leaf:nth-child(3)", 2, {
  delay: 1.5,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__leaf:nth-child(4)", 2, {
  delay: 1.6,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__leaf:nth-child(5)", 2, {
  delay: 1.7,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
TweenMax.from(".home__leaf:nth-child(6)", 2, {
  delay: 1.8,
  opacity: 0,
  y: -800,
  ease: Expo.easeInOut,
});
// SMOKE
var wind = $(window);

// Wow
new WOW().init();

// Show receipe
$(".receipe-grid").each(function () {
  $(this).children(".receipe-grid-item").slice(0, 9).show();
  $(".load-more-btn").on("click", function (e) {
    e.preventDefault();
    $(this)
      .closest(".menu-main-details-item")
      .find(".receipe-grid-item:hidden")
      .slice(0, 3)
      .slideDown();
  });
});

//Datepicket
$(".datepicker").datepicker({
  ignoreReadonly: true,
  allowInputToggle: true,
  disableTouchKeyboard: true,
  Readonly: true,
  autoclose: true,
});
// niceSelect
$(".select").niceSelect();

//Simple Parallax
var image = document.getElementsByClassName("delivery-boy");
new simpleParallax(image, {
  overflow: true,
  orientation: "right",
});

if ($(".odometer").length) {
  $(".odometer").appear();
  $(".odometer").appear(function () {
    var odo = $(".odometer");
    odo.each(function () {
      var countNumber = $(this).attr("data-count");
      $(this).html(countNumber);
    });
    window.odometerOptions = {
      format: "d",
    };
  });
}

// Menu-main-carousel-area
$(".menu-main-details-for").slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  infinite: false,
  draggable: false,
  asNavFor: ".menu-main-thumb-nav",
  speed: 1500,
});
$(".menu-main-thumb-nav").slick({
  slidesToShow: 6,
  slidesToScroll: 1,
  asNavFor: ".menu-main-details-for",
  dots: false,
  focusOnSelect: true,
  arrows: false,
  infinite: false,
  draggable: false,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        draggable: true,
        infinite: true,
        prevArrow: '<i class="fa-solid fa-arrow-left prev-arrow"></i>',
        nextArrow: '<i class="fa-solid fa-arrow-right next-arrow"></i>',
      },
    },

    {
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        draggable: true,
        infinite: true,
        prevArrow: '<i class="fa-solid fa-arrow-left prev-arrow"></i>',
        nextArrow: '<i class="fa-solid fa-arrow-right next-arrow"></i>',
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: true,
        draggable: true,
        infinite: true,
        prevArrow: '<i class="fa-solid fa-arrow-left prev-arrow"></i>',
        nextArrow: '<i class="fa-solid fa-arrow-right next-arrow"></i>',
      },
    },
  ],
});
$(".menu-details-carousel").slick({
  centerMode: true,
  centerPadding: "0",
  slidesToShow: 3,
  infinite: true,
  autoplay: false,
  autoplaySpeed: 3000,
  speed: 1300,
  prevArrow: '<i class="fa-solid fa-arrow-left prev-arrow"></i>',
  nextArrow: '<i class="fa-solid fa-arrow-right next-arrow"></i>',
  responsive: [
    {
      breakpoint: 991,
      settings: {
        centerPadding: "180px",
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 767,
      settings: {
        centerPadding: "0px",
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});
var swiper = new Swiper('.service-feature .services-slider', {
  slidesPerView: 5,
  spaceBetween: 24,
  // centeredSlides: true,
  speed: 1000,
  pagination: {
      el: '.service-feature .swiper-pagination',
      clickable: true,
  },
  navigation: {
      nextEl: '.service-feature .swiper-next',
      prevEl: '.service-feature .swiper-prev',
  },
  mousewheel: false,
  keyboard: true,
  autoplay: {
      delay: 2000,
  },
  loop: true,
  breakpoints: {
      0: {
          slidesPerView: 1,
      },
      480: {
          slidesPerView: 2,
      },
      787: {
          slidesPerView: 3,
      },
      991: {
          slidesPerView: 4,
      },
      1200: {
          slidesPerView: 4,
      }
  }
});
var swiper = new Swiper(".blog .posts-slider", {
  slidesPerView: 5,
  spaceBetween: 24,
  // centeredSlides: true,
  speed: 1000,
  pagination: {
    el: ".blog .swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".blog .swiper-next",
    prevEl: ".blog .swiper-prev",
  },
  mousewheel: false,
  keyboard: true,
  autoplay: {
    delay: 2000,
  },
  loop: true,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    480: {
      slidesPerView: 2,
    },
    787: {
      slidesPerView: 3,
    },
    991: {
      slidesPerView: 3,
    },
    1200: {
      slidesPerView: 3,
    },
  },
});

window.onload = function () {
  // Back to Top
  const getId = document.getElementById("backtotop");
  if (getId) {
    const topbutton = document.getElementById("backtotop");
    topbutton.onclick = function (e) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.onscroll = function () {
      if (
        document.body.scrollTop > 200 ||
        document.documentElement.scrollTop > 200
      ) {
        topbutton.style.opacity = "1";
      } else {
        topbutton.style.opacity = "0";
      }
    };
  }
};
  
  
//======< Custom Tab >======
$(".tab ul.tabs").addClass("active").find("> li:eq(0)").addClass("current");

$(".tab ul.tabs li a").on("click", function (g) {
  var tab = $(this).closest(".tab"),
    index = $(this).closest("li").index();

  tab.find("ul.tabs > li").removeClass("current");
  $(this).closest("li").addClass("current");

  tab
    .find(".tab_content")
    .find("div.tabs_item")
    .not("div.tabs_item:eq(" + index + ")")
    .slideUp();
  tab
    .find(".tab_content")
    .find("div.tabs_item:eq(" + index + ")")
    .slideDown();

  g.preventDefault();
});
$(function () {
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
});
sr.reveal(`.about__dish`, { delay: 500, distance: "100px", origin: "bottom" });
sr.reveal(`.about__burger`, { delay: 700, distance: "100px", duration: 1500 });
sr.reveal(`.about__ingredient`, { delay: 800, interval: 100 });
})



//Pizza
var pizzaTestimonial_slider = new Swiper('.pizza-testimonial-slide', {
  slidesPerView: 1,
  loop:true,
  speed: 1000,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  spaceBetween: 24,
  pagination: {
    el: ".pizza-testimonial-pagination",
    clickable: true,
  },
});


    // Add Class
    $(".add-class").click(function(){
      $(".class-here").addClass("active");
  });
  $(".add-class2").click(function(){
      $(".class-here").toggleClass("active");
  });
  
    $(".toggle-password").click(function() {

  $(this).toggleClass("fa-eye fa-eye-slash");
  var input = $($(this).attr("toggle"));
  if (input.attr("type") == "password") {
    input.attr("type", "text");
  } else {
    input.attr("type", "password");
  }
});
$('.sb-faq li .sb-question').on('click', function() {
  $(this).find('.sb-plus-minus-toggle').toggleClass('sb-collapsed');
  $(this).parent().toggleClass('sb-active');
});

  // LightBox Video
  if ($(".lightbox-video").length) {
    $(".lightbox-video").magnificPopup({
      // disableOn: 700,
      type: "iframe",
      mainClass: "mfp-fade",
      removalDelay: 160,
      preloader: false,
      iframe: {
        patterns: {
          youtube: {
            index: "youtube.com",
            id: "v=",
            src: "https://www.youtube.com/embed/%id%",
          },
        },
        srcAction: "iframe_src",
      },
      fixedContentPos: false,
    });
  }

(function () {
  const cartLinks = document.querySelectorAll(".shopcart");

  if (!cartLinks.length) {
    return;
  }

  const updateCartCount = () => {
    const storedCart = localStorage.getItem("cart");
    const cart = storedCart === null ? [] : JSON.parse(storedCart);
    const itemCount = cart.length;

    cartLinks.forEach((link) => {
      let badge = link.querySelector(".cart-count");

      if (!badge) {
        badge = document.createElement("span");
        badge.className = "cart-count";
        badge.setAttribute("aria-hidden", "true");
        link.append(badge);
      }

      badge.textContent = itemCount > 99 ? "99+" : String(itemCount);
      badge.hidden = itemCount === 0;
      link.setAttribute(
        "aria-label",
        `Shopping cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`
      );
    });
  };

  window.addEventListener("cart:updated", updateCartCount);
  window.addEventListener("storage", (event) => {
    if (event.key === "cart" || event.key === null) {
      updateCartCount();
    }
  });

  updateCartCount();
})();


 /* ================================
       Smooth Scroller And Title Animation Js Start
    ================================ */
    if ($('#smooth-wrapper').length && $('#smooth-content').length) {
        gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

        gsap.config({
            nullTargetWarn: false,
        });

        let smoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 2,
            effects: true,
            smoothTouch: 0.1,
            normalizeScroll: false,
            ignoreMobileResize: true,
        });
    }

     /* ================================
       Text Anim Js Start
    ================================ */

      if (
    typeof SplitText !== "undefined" &&
        document.querySelectorAll(".split-title").length > 0
        ) {
    document.querySelectorAll(".split-title").forEach((title) => {

        // split by words + chars (IMPORTANT)
        const split = new SplitText(title, {
        type: "words,chars"
        });

        // add class to chars
        split.chars.forEach((char) => {
        char.classList.add("char");
        });

        // GSAP animation
        gsap.to(split.chars, {
        scrollTrigger: {
            trigger: title,
            start: "top 90%",
            toggleActions: "play none none none"
        },
        duration: 0.8,
        clipPath: "inset(0% 0% -15% 0%)",
        x: 0,
        opacity: 1,
        ease: "power4.out",
        stagger: 0.03
        });

    });
    }

     if (typeof gsap !== "undefined") {
          gsap.registerPlugin(ScrollTrigger, SplitText);

          let mm = gsap.matchMedia();

          mm.add("(min-width: 1200px)", () => {

              let splits = [];

              // ===== tz-sub-tilte =====
              $('.tz-sub-tilte').each(function (index, el) {

              let split = new SplitText(el, {
                  type: "lines,words,chars",
                  linesClass: "split-line"
              });

              splits.push(split);

              gsap.set(split.chars, {
                  opacity: 0,
                  x: 7
              });

              gsap.to(split.chars, {
                  scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  end: "top 60%",
                  scrub: 1
                  },
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.2
              });
              });

              // ===== tz-itm-title =====
              $('.tz-itm-title').each(function (index, el) {

              let split = new SplitText(el, {
                  type: "lines,words,chars",
                  linesClass: "split-line"
              });

              splits.push(split);

              gsap.set(split.chars, {
                  opacity: 0.3,
                  x: -7
              });

              gsap.to(split.chars, {
                  scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  end: "top 60%",
                  scrub: 1
                  },
                  x: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.2
              });
              });

              // Ã°Å¸â€Â¥ MOST IMPORTANT PART
              ScrollTrigger.refresh();

              // Ã°Å¸â€Â¥ cleanup on breakpoint change
              return () => {
              splits.forEach(split => split.revert());
              ScrollTrigger.getAll().forEach(st => st.kill());
              };

          });
    }

   


