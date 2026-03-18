/**
 *  Класс для связи с сервером.
 *  Содержит методы для отправки запросов на сервер и получения ответов
 * */

import createRequest from "./api/createRequest";
import Ticket from "./Ticket";

export default class TicketService {
  constructor() {}

  /**
   * Получение списка всех тикетов
   * @param {Function} callback - функция, которая получит список тикетов
   */
  list(callback) {
    // Отправляем GET запрос на получение всех тикетов
    createRequest({
      url: "?method=allTickets",
      method: "GET",
      callback: (response) => {
        //Внутренний callback превращает response в массив tickets
        // Преобразуем каждый объект ответа в экземпляр класса Ticket
        const tickets = response.map((ticketData) => new Ticket(ticketData));
        callback(tickets); //вызывается уже переданный в параметры callback
      },
    });
  }

  /**
   * Получение конкретного тикета по ID
   * @param {string} id - идентификатор тикета
   * @param {Function} callback - функция с результатом
   */
  get(id, callback) {
    createRequest({
      url: `?method=ticketById&id=${id}`,
      method: "GET",
      callback: (response) => {
        // Преобразуем ответ в экземпляр Ticket
        const ticket = new Ticket(response);
        callback(ticket);
      },
    });
  }

  /**
   * Создание нового тикета
   * @param {Object} data - данные нового тикета {name, description}
   * @param {Function} callback - функция с результатом
   */
  create(data, callback) {
    createRequest({
      url: "?method=createTicket",
      method: "POST",
      data: {
        name: data.name,
        description: data.description || "",
        status: false, // Новый тикет всегда не выполнен
      },
      callback: (response) => {
        // Сервер возвращает созданный тикет
        const ticket = new Ticket(response);
        callback(ticket);
      },
    });
  }

  /**
   * Обновление существующего тикета
   * @param {string} id - ID тикета
   * @param {Object} data - новые данные
   * @param {Function} callback - функция с результатом
   */
  update(id, data, callback) {
    createRequest({
      url: `?method=updateById&id=${id}`,
      method: "POST",
      data: data,
      callback: (response) => {
        callback(response);
      },
    });
  }

  /**
   * Удаление тикета
   * @param {string} id - ID тикета
   * @param {Function} callback - функция после удаления
   */
  delete(id, callback) {
    createRequest({
      url: `?method=deleteById&id=${id}`,
      method: "GET", // Обрати внимание: DELETE тоже через GET в этом API
      callback: () => {
        callback(); // Просто вызываем callback без данных
      },
    });
  }
}
