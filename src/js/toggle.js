// Кнопки Показать все /Скрыть
// Работает для любого блока: у кнопки атрибут data-toggle, а блок ближайший родитель <section>.
// Состояние раскрыто это модификатор блока, например brands--expanded

document.querySelectorAll('[data-toggle]').forEach((button) => {
  const block = button.closest('section') // блок, который раскрываем
  const text = button.querySelector('[data-toggle-text]') // надпись на кнопке
  const modifier = `${block.classList[0]}--expanded` // brands - brands--expanded

  button.addEventListener('click', () => {
    const isExpanded = block.classList.toggle(modifier) // включает или выключаем модификатор
    button.setAttribute('aria-expanded', isExpanded) // подсказка для скринридеров
    text.textContent = isExpanded ? 'Скрыть' : 'Показать все' // меняет надпись
  })
})
