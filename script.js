const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});
const closeButton = document.getElementById('close-button');
closeButton.addEventListener('click', () => {
    sidebar.classList.remove('active');
    }
);
