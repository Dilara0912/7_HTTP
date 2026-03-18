/**
 *  Основной класс приложения
 * * Координирует работу всех компонентов
 * */

import TicketView from "./TicketView";
import TicketForm from "./TicketForm";

export default class HelpDesk {
  constructor(container, ticketService) {
    // Проверяем, что нам передали HTML элемент
    if (!(container instanceof HTMLElement)) {
      throw new Error("This is not HTML element!");
    }

    this.container = container; // Куда рендерить приложение - это HTML элемент
    this.ticketService = ticketService; // Сервис для отправки запросов на сервер - это экземпляр класса TicketService
    this.ticketView = new TicketView(); // Отображение тикетов
    this.ticketForm = new TicketForm(); // Форма создания/редактирования

    // Здесь будем хранить все загруженные тикеты
    this.tickets = [];
  }

  /**
   * Инициализация приложения
   * Запускается при загрузке страницы
   */
  init() {
    console.info("HelpDesk инициализирован");

    // Создаем основную структуру страницы
    this.renderLayout();

    // Добавляем форму в DOM
    this.container.append(this.ticketForm.render());

    // Настраиваем обработчики формы
    this.ticketForm.onSubmit = (data, id) => {
      if (id) {
        this.updateTicket(id, data);
      } else {
        this.createTicket(data);
      }
    };

    this.ticketForm.onCancel = () => {
      // Просто закрываем форму
    };

    // Загружаем тикеты с сервера
    this.loadTickets();

    // Показываем индикатор загрузки
    this.showLoading();
  }

  /**
   * Создает базовую разметку страницы
   */
  renderLayout() {
    // Очищаем контейнер
    this.container.innerHTML = "";

    // Создаем шапку с кнопкой "Добавить тикет"
    const header = document.createElement("div");
    header.className = "header";

    const title = document.createElement("h1");
    title.textContent = "HelpDesk";

    const addBtn = document.createElement("button");
    addBtn.className = "btn btn-primary";
    addBtn.id = "add-ticket-btn";
    addBtn.textContent = "Добавить тикет";

    // При клике на кнопку показываем форму создания
    addBtn.addEventListener("click", () => {
      this.ticketForm.showForCreate();
    });

    header.append(title);
    header.append(addBtn);

    // Создаем контейнер для списка тикетов
    const ticketsContainer = document.createElement("div");
    ticketsContainer.className = "tickets-list";
    ticketsContainer.id = "tickets-list";

    // Добавляем все на страницу
    this.container.append(header);
    this.container.append(ticketsContainer);
  }

  /**
   * Показывает индикатор загрузки
   */
  showLoading() {
    const container = document.getElementById("tickets-list");
    container.innerHTML = '<div class="loading">Загрузка тикетов...</div>';
  }

  /**
   * Загружает тикеты с сервера
   */
  loadTickets() {
    this.ticketService.list((tickets) => {
      this.tickets = tickets;
      this.renderTickets();
    });
  }

  /**
   * Отображает список тикетов
   */
  renderTickets() {
    const container = document.getElementById("tickets-list"); //Получаем контейнер
    container.innerHTML = ""; // Очищаем

    if (this.tickets.length === 0) {
      //Проверка на пустой список
      container.innerHTML = '<div class="loading">Нет тикетов</div>';
      return;
    }

    // Для каждого тикета создаем элемент и добавляем в контейнер
    this.tickets.forEach((ticket) => {
      const ticketEl = this.ticketView.renderTicket(ticket, {
        //далее вызываются колбэки при действиях с тикетом
        onToggleStatus: (id, newStatus) => this.toggleStatus(id, newStatus),
        onEdit: (id) => this.editTicket(id),
        onDelete: (id) => this.showDeleteModal(id),
        onTicketClick: (id) => this.showTicketDetails(id),
      });

      container.append(ticketEl);
    });
  }

  /**
   * Переключает статус выполнения тикета
   */
  toggleStatus(id, newStatus) {
    this.ticketService.update(id, { status: newStatus }, () => {
      // После обновления перезагружаем список
      this.loadTickets();
    });
  }

  /**
   * Редактирование тикета
   */
  editTicket(id) {
    const ticket = this.tickets.find((t) => t.id === id);
    if (ticket) {
      this.ticketForm.showForEdit(ticket);
    }
  }

  /**
   * Обновление тикета
   */
  updateTicket(id, data) {
    this.ticketService.update(id, data, () => {
      this.ticketForm.hide();
      this.loadTickets();
    });
  }

  /**
   * Создание нового тикета
   */
  createTicket(data) {
    this.ticketService.create(data, () => {
      this.ticketForm.hide();
      this.loadTickets();
    });
  }

  /**
   * Показывает модальное окно подтверждения удаления
   */
  showDeleteModal(id) {
    // Создаем модальное окно подтверждения
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "delete-modal";

    const modal = document.createElement("div");
    modal.className = "modal";

    const title = document.createElement("h2");
    title.textContent = "Удалить тикет";

    const message = document.createElement("p");
    message.textContent =
      "Вы уверены, что хотите удалить тикет? Это действие необратимо.";

    const actions = document.createElement("div");
    actions.className = "modal-actions";

    const confirmBtn = document.createElement("button");
    confirmBtn.className = "btn btn-danger";
    confirmBtn.textContent = "Удалить";

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "btn btn-secondary";
    cancelBtn.textContent = "Отмена";

    actions.append(confirmBtn);
    actions.append(cancelBtn);

    modal.append(title);
    modal.append(message);
    modal.append(actions);
    overlay.append(modal);

    document.body.append(overlay);

    // Добавляем обработчики
    confirmBtn.addEventListener("click", () => {
      this.deleteTicket(id);
      overlay.remove();
    });

    cancelBtn.addEventListener("click", () => {
      overlay.remove();
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.remove();
      }
    });

    // Показываем модальное окно
    setTimeout(() => overlay.classList.add("visible"), 0);
  }

  /**
   * Удаление тикета
   */
  deleteTicket(id) {
    this.ticketService.delete(id, () => {
      this.loadTickets();
    });
  }

  /**
   * Показывает детали тикета (описание)
   */
  showTicketDetails(id) {
    const descEl = document.getElementById(`desc-${id}`);

    // Если описание уже загружено и показано, просто скрываем
    if (descEl.style.display === "block") {
      descEl.style.display = "none";
      return;
    }

    // Показываем блок с описанием
    descEl.style.display = "block";

    // Если описание еще не загружено (там текст "Загрузка...")
    if (descEl.textContent === "Загрузка...") {
      // Загружаем полную информацию о тикете
      this.ticketService.get(id, (ticket) => {
        descEl.textContent = ticket.description || "Нет описания";
      });
    }
  }
}
