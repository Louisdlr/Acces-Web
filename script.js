document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  const dialog = document.getElementById('popup-confirmation');

  if (!form) return;


  const textRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s-]+$/;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nom = document.getElementById('nom').value.trim();
    const sujet = document.getElementById('sujet').value.trim();

    if (!textRegex.test(nom)) {
      alert(
        "Le nom ne doit contenir que des lettres, des espaces ou des tirets.\nLes caractères spéciaux comme $, _ ou les chiffres ne sont pas autorisés."
      );
      return;
    }
    if (!textRegex.test(sujet)) {
      alert(
        "Le sujet ne doit contenir que des lettres, des espaces ou des tirets.\nLes caractères spéciaux comme $, _ ou les chiffres ne sont pas autorisés."
      );
      return;
    }
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      alert('Merci ! Ton message a bien été pris en compte.');
    }

    form.reset();
  });
});
