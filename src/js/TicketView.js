/**
 *  Класс для отображения тикетов на странице.
 *  Он содержит методы для генерации разметки тикета.
 * */

export default class TicketView {
  constructor() {
    // Здесь будем хранить ссылки на созданные элементы
    this.elements = {};
  }

  /**
   * Создает HTML элемент для одного тикета
   * @param {Ticket} ticket - объект тикета
   * @param {Object} callbacks - функции-обработчики событий
   * @returns {HTMLElement} - DOM элемент тикета
   */
  renderTicket(ticket, callbacks) {
    // Создаем главный контейнер тикета
    const ticketEl = document.createElement("div");
    ticketEl.className = "ticket";
    ticketEl.dataset.id = ticket.id; // Сохраняем ID в data-атрибуте

    // Создаем верхнюю часть тикета (заголовок)
    const headerEl = document.createElement("div");
    headerEl.className = "ticket-header";

    // Создаем индикатор статуса (кружок)
    const statusEl = document.createElement("div");
    statusEl.className = `ticket-status ${ticket.status ? "completed" : ""}`;

    // При клике на статус вызываем toggleStatus
    statusEl.addEventListener("click", (e) => {
      e.stopPropagation(); // Не даем событию всплыть выше
      if (callbacks.onToggleStatus) {
        callbacks.onToggleStatus(ticket.id, !ticket.status);
      }
    });

    // Создаем элемент с названием тикета
    const nameEl = document.createElement("div");
    nameEl.className = "ticket-name";
    nameEl.textContent = ticket.name;

    // Создаем элемент с датой
    const dateEl = document.createElement("div");
    dateEl.className = "ticket-date";
    dateEl.textContent = ticket.formatDate();

    // Создаем контейнер для кнопок действий
    const actionsEl = document.createElement("div");
    actionsEl.className = "ticket-actions";

    // Кнопка редактирования (карандашик)
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = "✎";
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (callbacks.onEdit) {
        callbacks.onEdit(ticket.id);
      }
    });

    // Кнопка удаления (крестик)
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "✕";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (callbacks.onDelete) {
        callbacks.onDelete(ticket.id);
      }
    });

    // Собираем кнопки в контейнер
    actionsEl.append(editBtn);
    actionsEl.append(deleteBtn);

    // Собираем заголовок
    headerEl.append(statusEl);
    headerEl.append(nameEl);
    headerEl.append(dateEl);
    headerEl.append(actionsEl);

    // Создаем блок с описанием (изначально скрыт)
    const descriptionEl = document.createElement("div");
    descriptionEl.className = "ticket-description";
    descriptionEl.id = `desc-${ticket.id}`;
    descriptionEl.style.display = "none";
    descriptionEl.textContent = "Загрузка..."; // Пока загружается

    // При клике на заголовок показываем/скрываем описание
    headerEl.addEventListener("click", (e) => {
      // Проверяем, что кликнули не по кнопке
      if (e.target.closest("button")) return;
      if (callbacks.onTicketClick) {
        callbacks.onTicketClick(ticket.id);
      }
    });

    // Собираем весь тикет
    ticketEl.append(headerEl);
    ticketEl.append(descriptionEl);

    return ticketEl;
  }

  /**
   * Обновляет описание тикета
   * @param {string} id - ID тикета
   * @param {string} description - новое описание
   */
  updateDescription(id, description) {
    const descEl = document.getElementById(`desc-${id}`);
    if (descEl) {
      descEl.textContent = description || "Нет описания";
    }
  }
}
