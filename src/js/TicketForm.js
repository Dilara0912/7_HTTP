/**
 *  Класс для создания формы создания нового тикета
 *  * Управляет отображением и отправкой форм
 * */

export default class TicketForm {
  constructor() {
    this.element = null; // Здесь будет DOM элемент формы
    this.onSubmit = null; // Колбэк при отправке
    this.onCancel = null; // Колбэк при отмене
    this.currentId = null; // ID редактируемого тикета
  }

  /**
   * Создает HTML форму
   * @returns {HTMLElement} - DOM элемент формы
   */
  render() {
    // Создаем затемненный фон (оверлей)
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "ticket-modal";

    // Создаем контейнер формы
    const modal = document.createElement("div");
    modal.className = "modal";

    // Заголовок формы (будет меняться)
    const title = document.createElement("h2");
    title.className = "modal-title";
    title.id = "modal-title";
    title.textContent = "Создать тикет";

    // Создаем форму
    const form = document.createElement("form");
    form.id = "ticket-form";
    form.className = "ticket-form";

    // Поле для краткого описания
    const nameGroup = document.createElement("div");
    nameGroup.className = "form-group";

    const nameLabel = document.createElement("label");
    nameLabel.htmlFor = "ticket-name";
    nameLabel.textContent = "Краткое описание";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "ticket-name";
    nameInput.name = "name";
    nameInput.required = true; // Обязательное поле

    nameGroup.append(nameLabel);
    nameGroup.append(nameInput);

    // Поле для подробного описания
    const descGroup = document.createElement("div");
    descGroup.className = "form-group";

    const descLabel = document.createElement("label");
    descLabel.htmlFor = "ticket-description";
    descLabel.textContent = "Подробное описание";

    const descTextarea = document.createElement("textarea");
    descTextarea.id = "ticket-description";
    descTextarea.name = "description";
    descTextarea.rows = 4;

    descGroup.append(descLabel);
    descGroup.append(descTextarea);

    // Контейнер для кнопок
    const actionsGroup = document.createElement("div");
    actionsGroup.className = "modal-actions";

    // Кнопка отправки
    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "btn btn-primary";
    submitBtn.textContent = "Сохранить";

    // Кнопка отмены
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-secondary";
    cancelBtn.textContent = "Отмена";

    actionsGroup.append(submitBtn);
    actionsGroup.append(cancelBtn);

    // Собираем форму
    form.append(nameGroup);
    form.append(descGroup);
    form.append(actionsGroup);

    // Собираем модальное окно
    modal.append(title);
    modal.append(form);
    overlay.append(modal);

    // Добавляем обработчики событий
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Не даем форме отправиться по-обычному

      const formData = {
        name: nameInput.value.trim(),
        description: descTextarea.value.trim(),
      };

      if (this.onSubmit) {
        this.onSubmit(formData, this.currentId);
      }
    });

    cancelBtn.addEventListener("click", () => {
      this.hide();
      if (this.onCancel) this.onCancel();
    });

    // Клик по оверлею тоже закрывает форму
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        this.hide();
        if (this.onCancel) this.onCancel();
      }
    });

    this.element = overlay;
    return overlay;
  }

  /**
   * Показывает форму для создания нового тикета
   */
  showForCreate() {
    this.currentId = null;
    document.getElementById("modal-title").textContent = "Создать тикет";
    document.getElementById("ticket-name").value = "";
    document.getElementById("ticket-description").value = "";
    this.element.classList.add("visible");
  }

  /**
   * Показывает форму для редактирования тикета
   * @param {Ticket} ticket - редактируемый тикет
   */
  showForEdit(ticket) {
    this.currentId = ticket.id;
    document.getElementById("modal-title").textContent = "Изменить тикет";
    document.getElementById("ticket-name").value = ticket.name;
    document.getElementById("ticket-description").value =
      ticket.description || "";
    this.element.classList.add("visible");
  }

  /**
   * Скрывает форму
   */
  hide() {
    this.element.classList.remove("visible");
  }
}
