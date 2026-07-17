const readline = require('readline');

function createChatbot(domain) {
  const knowledge = {
    nodejs: ['Node.js is a JavaScript runtime.', 'Use npm to install packages.'],
    college: ['This is a college assignment project.', 'Dhruv is the student name used here.'],
    default: ['I can help with simple domain questions.']
  };

  return {
    answer(question) {
      const text = question.toLowerCase();
      if (text.includes('node')) return knowledge.nodejs[0];
      if (text.includes('college') || text.includes('assignment')) return knowledge.college[0];
      return knowledge.default[0];
    },
    domain
  };
}

const chatbot = createChatbot('college');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log('Domain chatbot started. Type your question or exit.');
rl.setPrompt('You> ');
rl.prompt();

rl.on('line', (input) => {
  const text = input.trim();
  if (text.toLowerCase() === 'exit') {
    console.log('Goodbye!');
    rl.close();
    return;
  }
  console.log('Bot> ' + chatbot.answer(text));
  rl.prompt();
});
