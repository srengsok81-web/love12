const title = document.getElementById('title');
const message = 'I LOVE YOU MEY';
const typingSpeed = 300;

document.body.classList.remove('not-loaded');

let index = 0;
const typeNextCharacter = () => {
  if (index < message.length) {
    title.textContent += message[index];
    index += 1;
  }

  if (index === message.length) {
    return;
  }

  window.setTimeout(typeNextCharacter, typingSpeed);
};

typeNextCharacter();