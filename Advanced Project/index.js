function contact(event) {

    event.preventDefault();

  const loading = document.querySelector('.modal__overlay--loading');
  const success = document.querySelector('.modal__overlay--success');

  loading.classList += ' modal__overlay--visible';

  emailjs
    .sendForm(
      'service_3vswvqb',
      'template_h7r3lcn',
      event.target,
      'aiMWjCTZsAqYeAqay'
    )
    .then(() => {
      loading.classList.remove('modal__overlay--visible');
      success.classList += ' modal__overlay--visible';
    })
    .catch(() => {
      loading.classList.remove('modal__overlay--visible');
      alert('The email service is temporarily unavailable. Please contact me directly at jacques.lien05@gmail.com');
    });
}

let isModalOpen = false;
function toggleModal() {
    isModalOpen = !isModalOpen;
    if (isModalOpen) {
        document.body.classList.add('modal--open');
    } else {
      document.body.classList.remove('modal--open')
    }
}