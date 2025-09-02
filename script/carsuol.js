$(document).ready(function () {
    $(".responsive").lightSlider({
      item: 7,
      loop: false,
      slideMove: 2,
      easing: "cubic-bezier(0.25, 0, 0.25, 1)",
      speed: 600,
      responsive: [
        {
          breakpoint: 1400,
          settings: {
            item: 6,
            slideMove: 1,
            slideMargin: 6,
          },
        },
        {
          breakpoint: 1150,
          settings: {
            item: 5,
            slideMove: 1,
            slideMargin: 6,
          },
        },
        {
          breakpoint: 900,
          settings: {
            item: 4,
            slideMove: 1,
            slideMargin: 6,
          },
        },
        {
          breakpoint: 700,
          settings: {
            item: 3,
            slideMove: 1,
            slideMargin: 6,
          },
        },
        {
          breakpoint: 500,
          settings: {
            item: 2,
            slideMove: 1,
            slideMargin: 6,
          },
        },
        {
          breakpoint: 350,
          settings: {
            item: 1,
            slideMove: 1,
            slideMargin: 6,
          },
        },
        
      ],
    });
  });

  // 

  $(document).ready(function () {
    var autoplaySlider = $("#autoplay").lightSlider({
      auto: true,
      item: 1,
      loop: true,
      onBeforeSlide: function (el) {
        $("#current").text(el.getCurrentSlideCount());
      },
    });
    $("#total").text(autoplaySlider.getTotalSlideCount());
  });