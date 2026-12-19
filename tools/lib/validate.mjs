// Dependency-free SVG sanity checker: well-formed tags, quoted attributes,
// duplicate ids and balanced CSS braces.

export function validateSvg(svg, id) {
  const errors = [];
  const stack = [];
  const ids = new Map();
  let i = 0;
  const len = svg.length;
  const voidTags = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);
  let rootSeen = false;

  while (i < len) {
    const ch = svg[i];
    if (ch !== '<') {
      const next = svg.indexOf('<', i);
      const text = svg.slice(i, next === -1 ? len : next);
      if (text.includes('>')) errors.push(`stray ">" in text near: ${text.slice(0, 40)}`);
      if (text.includes('&') && /&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(text)) {
        errors.push(`unescaped "&" in text: ${text.slice(0, 40)}`);
      }
      i = next === -1 ? len : next;
      continue;
    }
    if (svg.startsWith('<!--', i)) {
      const end = svg.indexOf('-->', i + 4);
      if (end === -1) { errors.push('unterminated comment'); break; }
      i = end + 3;
      continue;
    }
    // find end of tag, respecting quotes
    let j = i + 1;
    let quote = null;
    while (j < len) {
      const c = svg[j];
      if (quote) {
        if (c === quote) quote = null;
      } else if (c === '"' || c === "'") {
        quote = c;
      } else if (c === '>') {
        break;
      }
      j++;
    }
    if (j >= len) { errors.push('unterminated tag'); break; }
    const raw = svg.slice(i + 1, j);
    i = j + 1;

    if (raw.startsWith('!') || raw.startsWith('?')) {
      if (raw.startsWith('!DOCTYPE')) errors.push('DOCTYPE is not allowed in inline SVG');
      continue;
    }
    const closing = raw.startsWith('/');
    const selfClosing = !closing && raw.trimEnd().endsWith('/');
    const body = raw.replace(/^\//, '').replace(/\/\s*$/, '').trim();
    const nameMatch = body.match(/^([a-zA-Z][\w:.-]*)/);
    if (!nameMatch) { errors.push(`bad tag: <${raw.slice(0, 30)}>`); continue; }
    const tag = nameMatch[1];
    if (closing) {
      const top = stack.pop();
      if (top !== tag) errors.push(`mismatched closing </${tag}> (expected </${top ?? 'nothing'}>)`);
      continue;
    }
    if (stack.length === 0) {
      if (rootSeen) errors.push('multiple root elements');
      rootSeen = true;
      if (tag !== 'svg') errors.push('root element must be <svg>');
    }
    // attributes
    const attrStr = body.slice(nameMatch[0].length);
    const attrRe = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    let am;
    const seenAttrs = new Set();
    while ((am = attrRe.exec(attrStr))) {
      const an = am[1];
      if (seenAttrs.has(an)) errors.push(`duplicate attribute ${an} on <${tag}>`);
      seenAttrs.add(an);
      const av = am[2] ?? am[3] ?? am[4] ?? '';
      if (an === 'id') {
        if (ids.has(av)) errors.push(`duplicate id "${av}"`);
        ids.set(av, tag);
      }
    }
    if (tag === 'style' && !selfClosing) {
      const end = svg.indexOf('</style>', i);
      if (end === -1) { errors.push('unterminated <style>'); break; }
      const cssText = svg.slice(i, end);
      let depth = 0;
      for (const c of cssText) {
        if (c === '{') depth++;
        else if (c === '}') depth--;
        if (depth < 0) { errors.push('unbalanced CSS braces'); break; }
      }
      if (depth !== 0) errors.push(`unbalanced CSS braces (depth ${depth})`);
      if (cssText.includes('</')) errors.push('CSS contains closing tag sequence');
      if (cssText.includes('<')) errors.push('CSS contains raw "<"');
      i = end + '</style>'.length;
      continue;
    }
    if (!selfClosing && !voidTags.has(tag)) stack.push(tag);
  }
  if (stack.length) errors.push(`unclosed tags: ${stack.join(', ')}`);

  // raw checks
  const geom = [...svg.matchAll(/\s(?:d|cx|cy|x|y|x1|x2|y1|y2|r|rx|ry|width|height|points|transform|stroke-width|offset|opacity|fill-opacity|stroke-opacity|stop-color|stdDeviation|values)="([^"]*)"/g)].map((m) => m[1]).join(' ');
  if (/NaN|undefined|Infinity/.test(geom)) errors.push('contains NaN/undefined/Infinity in a geometry attribute');
  if (/NaN|undefined/.test(svg)) errors.push('contains NaN or undefined');
  if (/https?:\/\/(?!www\.w3\.org)/.test(svg)) errors.push('contains external URL');
  if (/<script/i.test(svg)) errors.push('contains script tag');
  const urlRefs = [...svg.matchAll(/url\(#([^)]+)\)/g)].map((m) => m[1]);
  for (const ref of urlRefs) if (!ids.has(ref) && !svg.includes(`id="${ref}"`)) errors.push(`url(#${ref}) has no matching id`);
  // path data sanity: must start with a move command and only contain path syntax
  for (const m of svg.matchAll(/\sd="([^"]*)"/g)) {
    const d = m[1];
    if (!/^[Mm]/.test(d)) errors.push(`path d does not start with M: "${d.slice(0, 40)}"`);
    if (/[Mm]\s*[Mm]/.test(d)) errors.push(`path d has doubled move command: "${d.slice(0, 50)}"`);
    if (/[^A-Za-z0-9eE+\-.,\s]/.test(d)) errors.push(`path d has unexpected characters: "${d.slice(0, 50)}"`);
  }
  return errors.map((e) => `[${id}] ${e}`);
}
