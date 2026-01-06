const scriptURL = 'https://script.google.com/macros/s/AKfycbxBPrNdVXrZC-WY6aphd94wW6LZZO8hj_Gzv1Jni_IZ5umRgbcbU8QhVMjeW7IPhH4k/exec';
  const form = document.forms['reisya-contact-form'];
  const btnSubmit = document.getElementById('btnSubmit');
  const btnLoading = document.getElementById('btnLoading');

  form.addEventListener('submit', e => {
    e.preventDefault();

    btnSubmit.style.display = 'none';
    btnLoading.style.display = 'flex';

    fetch(scriptURL, {
      method: 'POST',
      body: new FormData(form)
    })
    .then(response => {
      alert('Pesan berhasil dikirim!');
      form.reset();
    })
    .catch(error => {
      alert('Gagal mengirim pesan!');
      console.error(error.message);
    })
    .finally(() => {
      btnLoading.style.display = 'none';
      btnSubmit.style.display = 'block';
    });
  });