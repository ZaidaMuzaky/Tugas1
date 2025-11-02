document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = (document.getElementById('email') || {}).value || '';
    var password = (document.getElementById('password') || {}).value || '';
    email = email.trim();
    password = password.trim();

    var users = window.dataPengguna || [];
    var matched = users.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (matched) {
      var safeUser = {
        id: matched.id,
        nama: matched.nama,
        email: matched.email,
        role: matched.role,
        lokasi: matched.lokasi
      };
      sessionStorage.setItem('loggedUser', JSON.stringify(safeUser));
      window.location.href = 'dashboard.html';
    } else {
      alert('Email atau password salah.');
    }
  });
  
  var forgotBtn = document.getElementById('forgotBtn');
  var registerBtn = document.getElementById('registerBtn');
  var forgotModal = document.getElementById('forgotModal');
  var registerModal = document.getElementById('registerModal');

  function openModal(el) {
    if (!el) return;
    el.classList.add('show');
    el.setAttribute('aria-hidden', 'false');
    var firstInput = el.querySelector('input');
    if (firstInput) firstInput.focus();
  }

  function closeModal(el) {
    if (!el) return;
    el.classList.remove('show');
    el.setAttribute('aria-hidden', 'true');
  }

  if (forgotBtn) {
    forgotBtn.addEventListener('click', function () { openModal(forgotModal); });
  }

  if (registerBtn) {
    registerBtn.addEventListener('click', function () { openModal(registerModal); });
  }

  document.querySelectorAll('[data-close]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var backdrop = e.target.closest('.modal-backdrop');
      if (backdrop) closeModal(backdrop);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  var forgotForm = document.getElementById('forgotForm');
  if (forgotForm) {
    forgotForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (document.getElementById('forgotEmail') || {}).value || '';
      email = email.trim();
      if (!email) {
        alert('Masukkan email valid');
        return;
      }
      alert('Instruksi reset password telah dikirim ke ' + email + ' (demo)');
      closeModal(forgotModal);
    });
  }


  var registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = (document.getElementById('regNama') || {}).value || '';
      var email = (document.getElementById('regEmail') || {}).value || '';
      var password = (document.getElementById('regPassword') || {}).value || '';
      nama = nama.trim(); email = email.trim(); password = password.trim();
      if (!nama || !email || !password) { alert('Lengkapi semua kolom'); return; }

      try {
        window.dataPengguna = window.dataPengguna || [];
        var newId = (window.dataPengguna.reduce(function (m, u) { return Math.max(m, u.id || 0); }, 0) || 0) + 1;
        window.dataPengguna.push({ id: newId, nama: nama, email: email, password: password, role: 'Pengguna', lokasi: '' });
        alert('Pendaftaran sukses. Anda dapat login sekarang. (demo)');
        closeModal(registerModal);
      } catch (err) {
        console.error(err);
        alert('Terjadi kesalahan saat mendaftar');
      }
    });
  }
});
