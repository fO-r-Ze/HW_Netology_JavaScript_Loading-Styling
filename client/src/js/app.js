import '../css/style.css';

const API_URL =  'https://hw-netology-javascript-loading-styling.onrender.com/api/data'; // 'http://localhost:3000/api/data';

const container = document.getElementById('app-container');
const skeletonList = document.getElementById('skeleton-list');
const dataContainer = document.getElementById('data-container');
const refreshBtn = document.getElementById('refresh-btn');
const errorOverlay = document.getElementById('error-overlay'); // Получаем доступ к оверлею

let requestId = 0;

// Регистрация Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then((reg) => console.log('SW registered:', reg.scope))
      .catch((err) => console.error('SW registration failed:', err));
  });
}

async function fetchData() {
  requestId++;
  const currentRequestId = requestId;

  // Сбрасываем ошибку (прячем оверлей и убираем бледность скелетона)
  container.classList.remove('is-error');
  errorOverlay.style.opacity = '0';
  errorOverlay.style.pointerEvents = 'none';
  
  // Показываем скелетон
  skeletonList.classList.remove('hidden');
  dataContainer.classList.add('hidden');
  dataContainer.innerHTML = '';

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Network error');
    
    const result = await response.json();
    
    if (currentRequestId !== requestId) return;

    // Успех: скрываем скелетон, показываем данные
    skeletonList.classList.add('hidden');
    dataContainer.classList.remove('hidden');
    
    dataContainer.innerHTML = result.data.map(item => `
      <div class="data-card">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `).join('');

  } catch (error) {
    console.error('Ошибка загрузки:', error);

    if (currentRequestId !== requestId) return;

    // ЖЕСТКИЙ ТАЙМАУТ (Grace Period)
    setTimeout(() => {
      if (currentRequestId === requestId && !container.classList.contains('is-error')) {
        // Делаем скелетон бледным
        container.classList.add('is-error');
        // Показываем текст ошибки
        errorOverlay.style.opacity = '1';
        errorOverlay.style.pointerEvents = 'auto';
      }
    }, 1000);
  }
}

refreshBtn.addEventListener('click', fetchData);
fetchData();