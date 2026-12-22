// Mostra na tela a descrição de cada imagem (o mesmo texto que o leitor de tela lê).
const figuras = document.querySelectorAll('.descrita');

figuras.forEach((figura) => {
  const legenda = document.createElement('figcaption');
  legenda.textContent = figura.querySelector('img').alt;
  legenda.setAttribute('aria-hidden', 'true');
  figura.append(legenda);
});

const botao = document.querySelector('.ver-descricoes button');
botao.addEventListener('click', () => {
  const mostrar = document.body.classList.toggle('mostrar');
  botao.textContent = mostrar ? 'Esconder descrições das imagens' : 'Mostrar descrições das imagens';
});

// O feedback abre no e-mail da pessoa, com a mensagem pronta.
const formulario = document.querySelector('#feedback');
if (formulario) {
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const assunto = encodeURIComponent('Feedback do site Ver com audiodescrição');
    const texto = encodeURIComponent(`${formulario.mensagem.value}\n\n${formulario.nome.value}`);
    window.location.href = `mailto:correagiuliana30@gmail.com?subject=${assunto}&body=${texto}`;
  });
}

// Quando a página abre direto em uma seção, corrige a posição depois que tudo carrega.
let mexeu = false;
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((tipo) => {
  window.addEventListener(tipo, () => { mexeu = true; }, { once: true, passive: true });
});
window.addEventListener('load', async () => {
  await document.fonts.ready;
  const secao = document.getElementById(window.location.hash.slice(1));
  if (secao && !mexeu) secao.scrollIntoView({ behavior: 'instant' });
});
