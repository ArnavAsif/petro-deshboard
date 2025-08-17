// Toggle sidebar on mobile
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');

menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

// Profile dropdown
const profilePic = document.getElementById('profilePic');
const dropdownMenu = document.getElementById('dropdownMenu');

profilePic.addEventListener('click', () => {
  dropdownMenu.classList.toggle('show');
});

// Close dropdown if clicked outside
document.addEventListener('click', (e) => {
  if (!profilePic.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove('show');
  }
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('change', () => {
  if (themeToggle.checked) {
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
  }
});

// Logout button logic
function logout() {
  alert('Logging out...');
  // Add your logout logic here, e.g. clear session, redirect, etc.
}
