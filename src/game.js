let souls = 0;
const soulsEl = document.getElementById('souls');

document.getElementById('attack').addEventListener('click', () => {
  souls += 1;
  soulsEl.textContent = souls;
});
