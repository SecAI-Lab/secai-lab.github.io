// Site-wide scripts, loaded on every page after jQuery and Bootstrap.

$(document).ready(function() {
  // Mobile navigation menu toggle
  var menuToggle = $('#js-mobile-menu').unbind();
  $('#js-navigation-menu').removeClass('show');
  menuToggle.on('click', function(e) {
    e.preventDefault();
    $('#js-navigation-menu').slideToggle(function() {
      if ($('#js-navigation-menu').is(':hidden')) {
        $('#js-navigation-menu').removeAttr('style');
      }
    });
  });

  // Home page news carousel
  $('#newsCarousel').carousel({
    interval: 3000
  });
});
