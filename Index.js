const { Client, GatewayIntentBits } = require('discord.js');
const token = 'YOUR_BOT_TOKEN_HERE';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}!`);
});

const activeShifts = {};

client.on('messageCreate', message => {
  if (message.author.bot) return;

  if (message.content === '!startshift') {
    activeShifts[message.author.id] = Date.now();
    message.reply(`✅ Shift started! Have a great shift, ${message.author.username}!`);
  }

  if (message.content === '!endshift') {
    if (!activeShifts[message.author.id]) {
      return message.reply("❌ You haven't started a shift yet! Type !startshift first.");
    }
    const start = activeShifts[message.author.id];
    const mins = Math.round((Date.now() - start) / 60000);
    delete activeShifts[message.author.id];
    message.reply(`⏱️ Shift ended! You worked **${mins} minutes**. Great work!`);
  }
});

client.login(token);
