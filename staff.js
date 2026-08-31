const container = document.getElementById('card-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

nextBtn.addEventListener('click', () => {
  // Calculate the width of one card + its gap dynamically
  const cardWidth = container.querySelector('.card').clientWidth;
  const gap = 20; // Matches CSS gap
  
  container.scrollBy({
    left: cardWidth + gap,
    behavior: 'smooth'
  });
});

prevBtn.addEventListener('click', () => {
  const cardWidth = container.querySelector('.card').clientWidth;
  const gap = 20;
  
  container.scrollBy({
    left: -(cardWidth + gap),
    behavior: 'smooth'
  });
});
