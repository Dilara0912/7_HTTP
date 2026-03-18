/**
 * Универсальная f-я для отправки запросов на сервер -
 * принимает один параметр — объект options со следующими св-ми:
 * @param {Object} options - настройки запроса
 * Свойства объекта options:
 * @param {string} options.url - адрес запроса (например, "?method=allTickets")
 * @param {string} options.method - HTTP метод (GET, POST)
 * @param {Object} options.data - данные для отправки (для POST запросов)
 * @param {Function} options.callback - функция, которая выполнится после ответа
 * @returns {Promise} - промис для асинхронной работы
 */

const createRequest = async (options = {}) => {
  // Базовый URL нашего сервера
  // Предполагаем, что сервер запущен на localhost:7070
  //Когда фронтенд хочет получить данные, он стучится именно по этому адресу
  const BASE_URL = "http://localhost:7070";

  try {
    // Настраиваем параметры запроса
    const requestOptions = {
      method: options.method || "GET", // Если метод не указан, используем GET
      headers: {
        "Content-Type": "application/json", // Говорим серверу, что шлем JSON
      },
    };

    // Если есть данные для отправки (и это не GET запрос)
    if (options.data && options.method !== "GET") {
      // Преобразуем данные в JSON строку
      requestOptions.body = JSON.stringify(options.data);
    }

    // Отправляем запрос на сервер
    // options.url может быть "?method=allTickets" или "?method=ticketById&id=123"
    const response = await fetch(`${BASE_URL}${options.url}`, requestOptions);

    // Проверяем, успешен ли запрос (статус 200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Для запроса удаления сервер возвращает статус 204 (нет содержимого)
    if (response.status === 204) {
      // Вызываем callback с результатом null (ничего не вернулось)
      if (options.callback) options.callback(null);
      return null;
    }

    // Получаем данные из ответа (парсим JSON)
    const result = await response.json();

    // Если есть callback функция, вызываем её с результатом
    if (options.callback) options.callback(result);

    // Возвращаем результат
    return result;
  } catch (error) {
    // Если произошла ошибка, выводим её в консоль
    console.error("Request failed:", error);

    // Если есть callback, вызываем его с ошибкой
    if (options.callback) options.callback(null, error);

    // Пробрасываем ошибку дальше
    throw error;
  }
};

export default createRequest;
