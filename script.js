// Find menu-knappen og navigationen i HTML.
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

// Undgå JavaScript-fejl, hvis elementerne mangler.
if (menuButton && navigation) {
  // Åbn/luk mobilmenuen, og opdatér aria-expanded for skærmlæsere.
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('open', !isOpen);
  });

  // Luk menuen, når brugeren vælger et af linksene.
  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });

  // Nulstil menuen ved skift fra mobil til desktop (760px). 
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 760) {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}
