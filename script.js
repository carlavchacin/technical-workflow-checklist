
Carla Chacin <carlavchacin@gmail.com>
3:46 p.m. (hace 0 minutos)
para mí

const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const resetBtn = document.getElementById('reset-btn');

function updateProgress() {
const total = checkboxes.length;
const checked = Array.from(checkboxes).filter((cb) => cb.checked).length;
const percent = total > 0 ? Math.round((checked / total) * 100) : 0;

progressBar.style.width = `${percent}%`;
progressText.textContent = `${checked} of ${total} completed (${percent}%)`;
}

checkboxes.forEach((cb) => cb.addEventListener('change', updateProgress));

resetBtn.addEventListener('click', () => {
checkboxes.forEach((cb) => {
cb.checked = false;
});
updateProgress();
});

updateProgress();
