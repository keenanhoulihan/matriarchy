// Turns plain markdown patterns into the site's special text styles, so Sara can
// use them from the editor without any HTML:
//   - a paragraph that is entirely italic          -> signature
//   - a paragraph that is entirely bold            -> callout
//   - a bullet list written in ALL CAPS            -> spaced capitals ("litany")
//     ...and if it ends with a #hashtag item       -> centered ("affirmation")
//   - a leading "#" inside those lists is colored

const textOf = (n) => (n.type === 'text' ? n.value : (n.children || []).map(textOf).join(''));
const isBlank = (n) => n.type === 'text' && !n.value.trim();
const addClass = (n, c) => {
  n.properties = n.properties || {};
  const cur = n.properties.className || [];
  n.properties.className = [...(Array.isArray(cur) ? cur : [cur]), c];
};

function onlyChildrenOf(p, tag) {
  const kids = p.children.filter((k) => !isBlank(k));
  return kids.length > 0 && kids.every((k) => (k.type === 'element' && (k.tagName === tag || k.tagName === 'br')))
    && kids.some((k) => k.tagName === tag);
}

function colorHash(li) {
  const walk = (n) => {
    if (!n.children) return false;
    for (let i = 0; i < n.children.length; i++) {
      const c = n.children[i];
      if (c.type === 'text' && c.value.trim()) {
        if (c.value.trimStart().startsWith('#')) {
          const v = c.value.trimStart().slice(1);
          n.children.splice(i, 1,
            { type: 'element', tagName: 'span', properties: { className: ['hash'] }, children: [{ type: 'text', value: '#' }] },
            { type: 'text', value: v });
        }
        return true;
      }
      if (walk(c)) return true;
    }
    return false;
  };
  walk(li);
}

export default function rehypeSara() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'element' && node.tagName === 'p') {
        if (onlyChildrenOf(node, 'em')) addClass(node, 'signature');
        else if (onlyChildrenOf(node, 'strong')) addClass(node, 'callout');
      }
      if (node.type === 'element' && node.tagName === 'ul') {
        const items = node.children.filter((c) => c.type === 'element' && c.tagName === 'li');
        const texts = items.map((li) => textOf(li).trim());
        const capsish = texts.filter((t) => /[A-Z]/.test(t) && t === t.toUpperCase());
        const ok = items.length > 1 && capsish.length >= 1 && texts.every((t) => t === t.toUpperCase() || t.startsWith('#'));
        if (ok) {
          addClass(node, texts.some((t) => t.startsWith('#')) ? 'affirmation' : 'litany');
          items.forEach(colorHash);
        }
      }
      (node.children || []).forEach(visit);
    };
    visit(tree);
  };
}
