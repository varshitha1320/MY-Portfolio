document.getElementById('year').textContent = new Date().getFullYear();

const cards = document.querySelectorAll('.card, .mini-card, .project-card');
cards.forEach((card, index) => {
  card.animate(
    [
      { transform: 'translateY(8px)', opacity: 0 },
      { transform: 'translateY(0)', opacity: 1 }
    ],
    {
      duration: 500,
      delay: index * 60,
      fill: 'forwards',
      easing: 'ease-out'
    }
  );
});
