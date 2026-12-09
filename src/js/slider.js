import Swiper from 'swiper' // главный класс библиотеки слайдеров
import { Navigation, Pagination } from 'swiper/modules' // берет только нужные части: стрелки и точки

new Swiper('.swiper:not([data-slider])', {
  modules: [Navigation, Pagination], // включает подключённые модули
  loop: true, // слайды идут по кругу: после последнего снова первый
  navigation: { // стрелки  вперёдьи назад
    nextEl: '.swiper-button-next', // кнопка вперёд
    prevEl: '.swiper-button-prev', // кнопка назад
  },
  pagination: { // точки под слайдером
    el: '.swiper-pagination', // контейнер для точек
    clickable: true, // по точке можно кликнуть и перейти к слайду
  },
})
