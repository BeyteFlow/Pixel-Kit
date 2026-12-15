const KEYWORDS = /\b(import|from|export|default|function|return|const|let|new|await|async|if|else|for|of|in|type|interface)\b/g;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function codeHtml(code: string) {
  const strings: string[] = [];
  let out = escapeHtml(code).replace(/'[^'\n]*'|"[^"\n]*"/g, (match: string) => {
    const token = `\u0000${String.fromCharCode(65 + strings.length)}\u0000`;
    strings.push(match);
    return token;
  });

  out = out.replace(/(\s)([a-zA-Z][\w]*)=/g, '$1<b class="attr">$2</b>=');
  out = out.replace(/(&lt;\/?)([A-Z][\w]*)/g, '$1<b class="tag">$2</b>');
  out = out.replace(KEYWORDS, '<b class="kw">$1</b>');
  out = out.replace(/(\/\/[^\n]*)/g, '<span class="cm">$1</span>');

  out = out.replace(/\u0000([A-Z])\u0000/g, (_: string, letter: string) => {
    const match = strings[letter.charCodeAt(0) - 65] ?? '';
    return `<b class="str">${match}</b>`;
  });

  return out
    .split('\n')
    .map((line: string, i: number) => `<span class="cl"><i>${i + 1}</i>${line || ' '}</span>`)
    .join('\n');
}
