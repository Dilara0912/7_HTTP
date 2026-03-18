// const config = {
//     port: process.env.PORT ? Number(process.env.PORT) : 3030
// }

// console.log(config)

import express from "express"; // Фреймворк для создания сервера
import cors from "cors"; // Разрешает запросы с других доменов
import bodyParser from "body-parser"; // Помогает читать данные из запросов
import * as crypto from "crypto"; // Генерирует уникальные ID
import pino from "pino"; // Библиотека для логирования (записи событий)
import pinoPretty from "pino-pretty"; // Делает логи красивыми и читаемыми

const app = express();
const logger = pino(pinoPretty());

app.use(cors());
app.use(
  bodyParser.json({
    type(req) {
      return true;
    },
  }),
);
app.use((req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
});

//"хранилище" - массив объектов-заявок, с которыми мы работаем. Изначально он заполнен тестовыми данными.
let tickets = [
  {
    id: crypto.randomUUID(), // идентификатор (уникальный в пределах системы)
    name: "Поменять краску в принтере, ком. 404", // краткое описание
    description: "Принтер HP LJ-1210, картриджи на складе", // полное описание
    status: false, // boolean - сделано или нет
    created: Date.now(), // дата создания (timestamp)
  },
  {
    id: crypto.randomUUID(),
    name: "Переустановить Windows, PC-Hall24",
    description: "",
    status: false,
    created: Date.now(),
  },
  {
    id: crypto.randomUUID(),
    name: "Установить обновление KB-31642dv3875",
    description: "Вышло критическое обновление для Windows",
    status: false,
    created: Date.now(),
  },
];

//Главный обработчик (сердце сервера)- Самая важная часть. Сюда приходят ВСЕ запросы от фронтенда.
app.use(async (request, response) => {
  const { method, id } = request.query;
  switch (method) {
    case "allTickets": //один из case-ов (метод API) - получить все заявки
      logger.info("All tickets has been called");
      response.send(JSON.stringify(tickets)).end();
      break;
    case "ticketById": {
      //получить конкретную заявку
      const ticket = tickets.find((ticket) => ticket.id === id);
      if (!ticket) {
        response
          .status(404)
          .send(JSON.stringify({ message: "Ticket not found" }))
          .end();
        break;
      }
      response.send(JSON.stringify(ticket)).end();
      break;
    }
    case "createTicket": {
      //создать новую заявку
      try {
        const createData = request.body;
        const newTicket = {
          id: crypto.randomUUID(),
          name: createData.name,
          status: false,
          description: createData.description || "",
          created: Date.now(),
        };
        tickets.push(newTicket);
        logger.info(`New ticket created: ${JSON.stringify(newTicket)}`);
        response.send(JSON.stringify(newTicket)).end();
      } catch (error) {
        logger.error(`Error creating new ticket: ${error.message}`);
        response.status(500).send(JSON.stringify({ error: error.message }));
      }
      break;
    }
    case "deleteById": {
      //удалить заявку
      const ticket = tickets.find((ticket) => ticket.id === id);
      if (ticket) {
        tickets = tickets.filter((ticket) => ticket.id !== id);
        logger.info(`Ticket deleted: ${JSON.stringify(ticket)}`);
        response.status(204).end();
      } else {
        logger.warn(`Ticket not found: ${id}`);
        response
          .status(404)
          .send(JSON.stringify({ message: "Ticket not found" }))
          .end();
      }
      break;
    }
    case "updateById": {
      //обновить заявку
      const ticket = tickets.find((ticket) => ticket.id === id);
      const updateData = request.body;
      if (ticket) {
        Object.assign(ticket, updateData);
        logger.info(`Ticket updated: ${JSON.stringify(ticket)}`);
        response.send(JSON.stringify(tickets));
      } else {
        logger.warn(`Ticket not found: ${id}`);
        response
          .status(404)
          .send(JSON.stringify({ message: "Ticket not found" }))
          .end();
      }
      break;
    }
    default:
      logger.warn(`Unknown method: ${method}`);
      response.status(404).end();
      break;
  }
});

//Запуск сервера
const port = process.env.PORT || 7070; //// Берем порт из переменных окружения или 7070

const bootstrap = async () => {
  try {
    app.listen(port, () =>
      // Запускаем сервер
      logger.info(`Server has been started on http://localhost:${port}`),
    );
  } catch (error) {
    console.error(error);
  }
};

bootstrap(); // Вызываем функцию запуска
