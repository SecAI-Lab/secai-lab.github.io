// Site-wide scripts, loaded on every page after jQuery and Bootstrap.
$(function () {
  // Mobile navigation menu
  const menu = $('#js-navigation-menu');
  menu.removeClass('show');
  $('#js-mobile-menu').on('click', function (e) {
    e.preventDefault();
    menu.slideToggle(function () {
      if (menu.is(':hidden')) {
        menu.removeAttr('style');
      }
    });
  });

  // Home page news carousel
  $('#newsCarousel').carousel({ interval: 3000 });
});
