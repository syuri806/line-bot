require('dotenv').config();

const express = require('express');
const line = require('@line/bot-sdk');

const app = express();

app.use('/images', express.static('public'));

const config = {
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.CHANNEL_SECRET
};

const client = new line.messagingApi.MessagingApiClient({
  channelAccessToken: config.channelAccessToken
});

app.post('/webhook', line.middleware(config), async (req, res) => {
  const events = req.body.events || [];

  if (events.length === 0) {
    return res.sendStatus(200);
  }

  for (const event of events) {
    if (
      event.type === 'message' &&
      event.message.type === 'text' &&
      event.message.text === 'おすすめ商品'
    ) {
      await client.replyMessage({
        replyToken: event.replyToken,
        messages: [
          {
            type: 'text',
            text: 'おすすめ商品はこちらです🍣🥚'
          },
          {
            type: 'image',
            originalContentUrl: `${process.env.BASE_URL}/images/menu1.png`,
            previewImageUrl: `${process.env.BASE_URL}/images/menu1.png`
          },
          {
            type: 'image',
            originalContentUrl: `${process.env.BASE_URL}/images/menu2.png`,
            previewImageUrl: `${process.env.BASE_URL}/images/menu2.png`
          },
          {
            type: 'image',
            originalContentUrl: `${process.env.BASE_URL}/images/menu3.png`,
            previewImageUrl: `${process.env.BASE_URL}/images/menu3.png`
          },
          {
            type: 'image',
            originalContentUrl: `${process.env.BASE_URL}/images/menu4.png`,
            previewImageUrl: `${process.env.BASE_URL}/images/menu4.png`
          }
        ]
      });
    }
  }

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log('サーバー起動 http://localhost:3000');
});
