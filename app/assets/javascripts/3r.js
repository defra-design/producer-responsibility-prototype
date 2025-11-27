// Password show/hide toggle
document.addEventListener('DOMContentLoaded', function() {
  var toggleButton = document.getElementById('toggle-password');
  var passwordInput = document.getElementById('password');
  
  if (toggleButton && passwordInput) {
    toggleButton.addEventListener('click', function() {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleButton.textContent = 'Hide';
        toggleButton.setAttribute('aria-label', 'Hide password');
      } else {
        passwordInput.type = 'password';
        toggleButton.textContent = 'Show';
        toggleButton.setAttribute('aria-label', 'Show password');
      }
    });
  }
});

