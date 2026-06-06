const API_URL = 'https://api.coinlore.net/api/tickers/';

const cryptoList = document.getElementById('cryptoList');
const statusCard = document.getElementById('statusCard');
const refreshButton = document.getElementById('refreshButton');
const cryptoRowTemplate = document.getElementById('cryptoRowTemplate');

function formatUsd(value) {
  const numberValue = Number(value);

  if (Number.isNaN(numberValue)) {
    return '$0.00';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: numberValue < 1 ? 4 : 2,
    maximumFractionDigits: numberValue < 1 ? 6 : 2,
  }).format(numberValue);
}

function createCryptoRow(coin) {
  const row = cryptoRowTemplate.content.firstElementChild.cloneNode(true);

  row.querySelector('.rank').textContent = coin.rank;
  row.querySelector('.coin-name').textContent = coin.name;
  row.querySelector('.symbol').textContent = coin.symbol;
  row.querySelector('.price').textContent = formatUsd(coin.price_usd).replace('$', '');

  return row;
}

async function loadCryptoData() {
  statusCard.classList.remove('error');
  statusCard.classList.add('is-visible');
  statusCard.textContent = 'Mengambil data cryptocurrency...';
  cryptoList.innerHTML = '';
  refreshButton.disabled = true;

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Data tidak berhasil dimuat.');
    }

    const result = await response.json();
    const coins = result.data || [];

    coins.forEach((coin) => {
      cryptoList.appendChild(createCryptoRow(coin));
    });

    statusCard.textContent = '';
    statusCard.classList.remove('is-visible');
  } catch (error) {
    statusCard.classList.add('error');
    statusCard.classList.add('is-visible');
    statusCard.textContent = 'Gagal mengambil data. Periksa koneksi internet atau coba muat ulang.';
  } finally {
    refreshButton.disabled = false;
  }
}

refreshButton.addEventListener('click', loadCryptoData);
loadCryptoData();
