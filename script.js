function updateClock() {
  const now = new Date();
  let h = now.getHours();

  document.getElementById('period').textContent  = h >= 12 ? 'PM' : 'AM';
  document.getElementById('hours').textContent   = String(h % 12 || 12).padStart(2, '0');
  document.getElementById('minutes').textContent = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('seconds').textContent = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('date').textContent    = now.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'2-digit', year:'numeric' });
}

setInterval(updateClock, 1000);
updateClock();