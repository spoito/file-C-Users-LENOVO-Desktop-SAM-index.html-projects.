document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('form-message').textContent = "Merci ! Votre message a bien été envoyé.";
  document.getElementById('contact-form').reset();
});