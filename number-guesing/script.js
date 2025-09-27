    let secretNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    function checkGuess() {
      const guessInput = document.getElementById('guess');
      const message = document.getElementById('message');
      let guess = Number(guessInput.value);

      if (!guess || guess < 1 || guess > 100) {
        message.textContent = '⚠️ Masukkan angka valid antara 1 - 100!';
        return;
      }

      attempts++;

      if (guess === secretNumber) {
        message.textContent = `🎉 Benar! Angkanya ${secretNumber}. Kamu menebak dalam ${attempts} percobaan.`;
      } else if (guess < secretNumber) {
        message.textContent = '📉 Terlalu kecil! Coba angka lebih besar.';
      } else {
        message.textContent = '📈 Terlalu besar! Coba angka lebih kecil.';
      }

      guessInput.value = '';
      guessInput.focus();
    }

    function resetGame() {
      secretNumber = Math.floor(Math.random() * 100) + 1;
      attempts = 0;
      document.getElementById('message').textContent = 'Game direset. Mulai tebak angkanya...';
      document.getElementById('guess').value = '';
    }