const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved user preference
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  // 1. Update the HTML attribute (This triggers the CSS change)
  htmlElement.setAttribute('data-theme', newTheme);
  
  // 2. Save the choice for the next visit
  localStorage.setItem('theme', newTheme);
});