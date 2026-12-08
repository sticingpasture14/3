// Панели: боковое меню и две формы.
// Открываются кнопками с атрибутом data-panel-open="id панели",
// закрываются крестиком или фоном (data-panel-close) и клавишей Esc.

const overlay = document.querySelector('.overlay') // светлый фон за панелью
const panels = document.querySelectorAll('.sidebar, .modal') // все панели на странице

// Имя класса «открыто» берём от блока: sidebar → sidebar--open, modal → modal--open
const openClass = (panel) => `${panel.classList[0]}--open`

// Закрыть все панели
function closePanels() {
  panels.forEach((panel) => panel.classList.remove(openClass(panel)))
  overlay.classList.remove('overlay--open')
  document.body.classList.remove('page--locked') // снова можно прокручивать страницу
}

// Открыть панель по её id (сначала закрываем остальные, чтобы не было двух сразу)
function openPanel(id) {
  closePanels()
  const panel = document.getElementById(id)
  panel.classList.add(openClass(panel))
  overlay.classList.add('overlay--open')
  document.body.classList.add('page--locked') // запрещаем прокрутку страницы под панелью
  panel.querySelector('[data-panel-close]')?.focus() // фокус на крестик, чтобы работала клавиатура
}

// Один обработчик на весь документ (делегирование): смотрим, по чему кликнули
document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-panel-open]')
  if (opener) {
    event.preventDefault() // ссылка href="#" не должна прыгать наверх страницы
    openPanel(opener.dataset.panelOpen) // dataset.panelOpen = значение data-panel-open
    return
  }
  if (event.target.closest('[data-panel-close]')) {
    closePanels()
  }
})

// Esc закрывает панель
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePanels()
})

// Пока формы никуда не отправляются: очищаем поля и закрываем панель
document.querySelectorAll('.form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    form.reset()
    closePanels()
  })
})
