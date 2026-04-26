function toggleDarkMode() {
  document.body.classList.toggle('dark');
}

function buyProduct(product) {
  alert('Berhasil checkout: ' + product);
}

function verifyPayment() {
  const status = document.getElementById('paymentStatus');

  status.innerHTML = 'Mengecek pembayaran...';

  setTimeout(() => {
    status.innerHTML = 'Pembayaran berhasil';
  }, 3000);
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const chatBox = document.getElementById('chatBox');

  if (input.value === '') return;

  const msg = document.createElement('div');

  msg.className = 'buyer-msg';
  msg.innerHTML = input.value;

  chatBox.appendChild(msg);

  input.value = '';

  setTimeout(() => {
    const reply = document.createElement('div');

    reply.className = 'seller-msg';
    reply.innerHTML = 'Pesan diterima seller.';

    chatBox.appendChild(reply);
  }, 1000);
}

function loginAdmin() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const secret = document.getElementById('secret').value;

  const status = document.getElementById('loginStatus');

  if (
    username === 'admin' &&
    password === 'RoboMarketSecure2026' &&
    secret === 'RBX-SECURE-KEY-01'
  ) {
    status.innerHTML = 'Login admin berhasil';

    document.getElementById('adminPanel').style.display = 'block';
  } else {
    status.innerHTML = 'Login gagal';
  }
}

function updateStock() {
  const newStock = document.getElementById('newStock').value;

  document.getElementById('stock1').innerHTML = newStock;

  alert('Stok berhasil diupdate');
}