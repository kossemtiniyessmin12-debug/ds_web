function envoyermail(event) {
  // Empêcher le rechargement de la page
  if (event) event.preventDefault();
  
  // Récupérer tous les champs
  const inputs = document.querySelectorAll('.contact-form input[type="text"]');
  const email = document.querySelector('.contact-form input[type="email"]');
  const textarea = document.querySelector('.contact-form textarea');
  
  // Vérifier si les champs sont vides
  if (!inputs[0].value || !email.value || !textarea.value) {
    alert('Veuillez remplir tous les champs obligatoires.');
    return false;
  }
  
  // Si tout est rempli
  alert('Message reçu ! Merci.');
  
  // Réinitialiser le formulaire
  document.querySelector('.contact-form form').reset();
  
  return false;
}