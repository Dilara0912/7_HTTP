![CI](https://github.com/Dilara0912/7_HTTP/actions/workflows/web.yml/badge.svg)
https://dilara0912.github.io/7_HTTP/

Примеры запросов (как фронтенд должен общаться с сервером):

* GET    ?method=allTickets           - список тикетов
* GET    ?method=ticketById&id=`<id>` - полное описание тикета (где `<id>` - идентификатор тикета)
* POST   ?method=createTicket         - создание тикета (`<id>` генерируется на сервере, в теле формы `name`, `description`, `status`)

Соответственно:
* POST   ?method=createTicket         - в теле запроса форма с полями для объекта типа `Ticket` (с `id` = `null`)
* POST   ?method=updateById&id=<id> - в теле запроса форма с полями для обновления объекта типа Ticket по id
* GET    ?method=allTickets           - массив объектов типа `Ticket` (т.е. без `description`)
* GET    ?method=ticketById&id=<id> - объект типа Ticket
* GET    ?method=deleteById&id=<id> - удалить объект типа Ticket по id, при успешном запросе статус ответа 204


Ваше приложение должно реализовывать следующий функционал:

Отображение всех тикетов (загрузить с сервера)
Создание нового тикета (отправить данные на сервер)
Удаление тикета (удалить с сервера)
Изменение(обновление) тикета (обновить данные на сервере)
Отметка о выполнении каждого тикета  (изменить статус)