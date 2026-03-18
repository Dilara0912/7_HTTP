//Класс заявки (модель данных - описывает, как выглядит тикет)

export default class Ticket {
  constructor({ id, name, description, status, created }) {
    //объект с данными тикета
    this.id = id; // Уникальный идентификатор
    this.name = name; // Краткое название
    this.description = description; // Полное описание
    this.status = status; // Статус (true - выполнено, false - не выполнено)
    this.created = created; // Дата создания (timestamp)
  }

  formatDate() {
    //метод для форматирования даты
    const date = new Date(this.created);
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}
