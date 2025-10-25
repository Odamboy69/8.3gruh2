import TelegramBot from "node-telegram-bot-api";
const TOKEN = "8213980179:AAH12xlvFEbuNpMFqXSGrm8e0RmwCYtzGVE"

const bot = new TelegramBot(TOKEN, { polling: true })

bot.on("message", function (msg) {
    const chatID = msg.chat.id
    const text = msg.text

    bot.sendMessage(chatID,`salom -> ${text}`)
    console.log(msg);
    

})

console.log("bot ishga tushdi ...");
