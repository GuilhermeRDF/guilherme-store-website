const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');

let active = 0;
const total = items.length;

function update(direction) {
  // remove classes atuais
  items[active].classList.remove('active');
  dots[active].classList.remove('active');

  // muda índice conforme a direção
  if (direction > 0) {
    active++;
    if (active >= total) active = 0; // volta pro início
  } else if (direction < 0) {
    active--;
    if (active < 0) active = total - 1; // vai pro final
  }

  // adiciona classes novas
  items[active].classList.add('active');
  dots[active].classList.add('active');

  // atualiza número com zero à esquerda
  const formattedNumber = (active + 1).toString().padStart(2, '0');
  numberIndicator.textContent = formattedNumber;
}

// eventos de clique
prevButton.addEventListener('click', () => update(-1));
nextButton.addEventListener('click', () => update(1));

