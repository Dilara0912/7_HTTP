//Точка входа

import HelpDesk from "./HelpDesk";
import TicketService from "./TicketService";

// Ждем, когда загрузится DOM
document.addEventListener("DOMContentLoaded", () => {
  // Находим корневой элемент
  const root = document.getElementById("root");

  // Создаем сервис для работы с сервером
  const ticketService = new TicketService();

  // Создаем приложение
  const app = new HelpDesk(root, ticketService);

  // Запускаем приложение
  app.init();
});
