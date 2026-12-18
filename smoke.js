/* Комплект etrn-oformlenie-podpisanie. Счётчики и форма заводятся основной сессией (П-84);
   до этого поля пусты и страница горит красной полосой. */
window.SMOKE = {
  KIT: "etrn-oformlenie-podpisanie",
  METRIKA_ID: "113892019",
  GA_ON: false,  /* в России — только Метрика (П-84, 152-ФЗ) */
  GA4_ID: "",
  FORM_ID: "6b2154dd974ab235ed734a4c",  /* Яндекс.Форма «сообщить о запуске», одно поле; после отправки — переход на pay.html?sent=1 */
  CONSENT_BANNER: false,  /* баннера нет — решение Владельца 06.10.2026 */
  WEBVISOR: true
};

/* Движок — общий, грузится страницей следом за этим файлом: https://super-romeo.github.io/smoki-base/v1/smoke-ru.js (СМ-23). */
