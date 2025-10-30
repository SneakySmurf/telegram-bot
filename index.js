const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_API = `https://api.telegram.org/bot${TOKEN}`;

function replaceInstagramLink(text) {
  return text.replace(/https:\/\/www\.instagram\.com/g, 'https://www.kkinstagram.com');
}

app.post('/api/webhook', async (req, res) => {
  const message = req.body.message;

  if (!message || !message.text) {
    return res.sendStatus(200);
  }

  const chatId = message.chat.id;
  const messageId = message.message_id;
  const newText = replaceInstagramLink(message.text);

  if (newText !== message.text) {
    // Отправить изменённое сообщение
    await axios.post(`${TELEGRAM_API}/sendMessage`, {
      chat_id: chatId,
      text: newText,
    });

    // Удалить оригинал
    await axios.post(`${TELEGRAM_API}/deleteMessage`, {
      chat_id: chatId,
      message_id: messageId,
    });
  }

  res.sendStatus(200);
});

module.exports = app;
