import Swiper from 'swiper' // главный класс библиотеки слайдеров
import { Pagination } from 'swiper/modules' // модуль точек под слайдером

// Слайдеры страницы услуг нужны только на телефоне
// Ширину смотрим один раз при загрузке страницы: при ресайзе слайдер не включаем и не выключаем
const isMobile = window.matchMedia('(max-width: 767px)').matches

if (isMobile) {
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    new Swiper(slider, { // создаёт слайдер на каждом элементе с атрибутом data-slider
      modules: [Pagination], // включаем модуль точек
      slidesPerView: 'auto', // сколько слайдов видно в авто значит, ширину берём из CSS
      spaceBetween: 16, // расстояние между слайдами, px
      observer: true, // слайдер сам обновляется, если внутри что-то изменилось
      breakpoints: {
        1119: { // от 1119px и шире...
          enabled: false, // ...слайдер выключается
        },
      },
      pagination: { // точки под слайдером
        el: slider.querySelector('.swiper-pagination'), // контейнер для точек внутри этого слайдера
        clickable: true, // по точке можно кликнуть и перейти к слайду
        type: 'bullets', // вид точек: кружки
      },
    })
  })
}
