// Share one native dialog across the publication list.
const figureDialog = document.querySelector('#figureDialog');
figureDialog.querySelector('button').onclick = () => figureDialog.close();
figureDialog.addEventListener('click', event => {
  if (event.target === figureDialog) figureDialog.close();
});

function paperFigure(paper) {
  const fig = paper.figure;
  if (!fig) return el('div', {class: 'noFigure'});
  const image = el('img', {
    src: fig.thumbnail || fig.src, alt: fig.alt, loading: 'lazy', decoding: 'async'
  });
  const button = el('button', {
    class: 'fig', type: 'button', 'aria-haspopup': 'dialog',
    'aria-label': 'Enlarge figure for ' + paper.title
  }, [image]);
  button.onclick = () => {
    const full = figureDialog.querySelector('img');
    full.src = fig.src;
    full.alt = fig.alt;
    figureDialog.querySelector('h3').textContent = paper.title;
    figureDialog.querySelector('p').textContent = fig.caption;
    figureDialog.showModal();
  };
  return button;
}
