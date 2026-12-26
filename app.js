const find = id => document.getElementById(id);
let reversed = false;

function tag(name, text) {
  const node = document.createElement(name);
  if (text) node.textContent = text;
  return node;
}

function card({ink,paper,ratio}) {
  if (reversed) [ink,paper] = [paper,ink];
  const box = tag('article'), sample = tag('div'), bottom = tag('div');
  sample.className = 'sample';
  sample.style.color = ink;
  sample.style.background = paper;
  sample.append(tag('span','Aa'), tag('strong',ratio.toFixed(2) + ':1'));
  bottom.className = 'bottom';
  const copy = tag('button','Copy CSS');
  const css = 'color: ' + ink + '; background-color: ' + paper + ';';
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(css);
      copy.textContent = 'Copied';
      setTimeout(() => copy.textContent = 'Copy CSS', 1400);
    } catch {
      find('message').textContent = css;
    }
  };
  bottom.append(tag('code',ink + ' / ' + paper),copy);
  box.append(sample,bottom);
  return box;
}

function render() {
  for (const id of ['cards','strip','count','message']) find(id).replaceChildren();
  try {
    const colors = parseColors(find('colors').value);
    const pairs = rankPairs(colors,Number(find('min').value));
    for (const color of colors) {
      const tile = tag('span');
      tile.title = color;
      tile.style.background = color;
      find('strip').append(tile);
    }
    find('count').textContent = pairs.length + ' of ' + colors.length*(colors.length-1)/2 + ' pairs';
    if (!pairs.length) find('message').textContent = 'No matches. Try a lower minimum or a wider range of colors.';
    find('cards').append(...pairs.map(card));
  } catch (error) {
    find('message').textContent = error.message;
  }
}

find('palette').onsubmit = event => { event.preventDefault(); render(); };
find('swap').onclick = () => { reversed = !reversed; render(); };
find('min').onchange = render;
render();
