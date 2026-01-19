const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const userId = document.getElementById('user-id').value;
    const nominal = document.getElementById('nominal').value;

    console.log('User ID:', userId);
    console.log('Nominal:', nominal);

    // TODO: Add payment gateway integration here
    alert('Pembayaran berhasil (simulasi)');
});
