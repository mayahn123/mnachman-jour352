

// ---------- Progress bar + shrinking header ----------

var bar = document.getElementById('progress');
var header = document.querySelector('.site-header');

function onScroll() {
  var scrolled = window.scrollY;
  var total = document.documentElement.scrollHeight - window.innerHeight;

  // Progress bar: grows as the reader scrolls down the page
  if (total > 0) {
    bar.style.width = (scrolled / total * 100) + '%';
  }

  // Header: the big title shrinks after a little scrolling
  header.classList.toggle('shrunk', scrolled > 40);
}

window.addEventListener('scroll', onScroll);
onScroll();


// ---------- Scrollytelling ----------


if (typeof scrollama === 'function') {

  document.documentElement.classList.add('scrolly-on');

  var photos = document.querySelectorAll('.scrolly-photo');

  var scroller = scrollama();

  scroller
    .setup({
      step: '.scrolly .step',   
      offset: 0.5               
    })
    .onStepEnter(function (response) {

      var photoNumber = response.element.getAttribute('data-photo');

      photos.forEach(function (photo) {
        var isMatch = photo.getAttribute('data-photo') === photoNumber;
        photo.classList.toggle('is-active', isMatch);
      });
    });


  window.addEventListener('resize', scroller.resize);
}