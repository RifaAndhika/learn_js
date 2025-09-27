
    const slides = document.querySelector('.slides');
    const images = document.querySelectorAll('.slides img');
    const indicators = document.getElementById('indicators');

    let index = 0;

    // Buat dot indicator
    images.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => moveToSlide(i));
      indicators.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateSlide() {
      slides.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(dot => dot.classList.remove('active'));
      dots[index].classList.add('active');
    }

    function nextSlide() {
      index = (index + 1) % images.length;
      updateSlide();
    }

    function prevSlide() {
      index = (index - 1 + images.length) % images.length;
      updateSlide();
    }

    function moveToSlide(i) {
      index = i;
      updateSlide();
    }

    //Auto slide setiap 4 detik
    setInterval(nextSlide, 4000);
 