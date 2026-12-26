'use strict';

function parseColors(text) {
  const colors = text.trim().split(/[\s,]+/).map(token => {
    const digits = token.replace(/^#/, '').toUpperCase();
    if (!/^(?:[A-F0-9]{3}|[A-F0-9]{6})$/.test(digits)) {
      throw new Error('Use three or six hex digits per color.');
    }
    return '#' + (digits.length === 3 ? digits.replace(/./g, '$&$&') : digits);
  });
  const distinct = [...new Set(colors)];
  if (distinct.length < 2 || distinct.length > 12) throw new Error('Provide 2 to 12 distinct colors.');
  return distinct;
}

function luminance(hex) {
  const linear = [1,3,5].map(start => {
    const v = parseInt(hex.slice(start,start+2),16) / 255;
    return v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055) ** 2.4;
  });
  return 0.2126*linear[0] + 0.7152*linear[1] + 0.0722*linear[2];
}

function rankPairs(colors, threshold = 1) {
  const pairs = [];
  for (let i = 0; i < colors.length; i++) {
    for (const other of colors.slice(i+1)) {
      const [ink,paper] = [colors[i], other].sort((a,b) => luminance(a)-luminance(b));
      const ratio = (luminance(paper)+0.05)/(luminance(ink)+0.05);
      if (ratio >= threshold) pairs.push({ink,paper,ratio});
    }
  }
  return pairs.sort((a,b) => b.ratio-a.ratio);
}

if (typeof module !== 'undefined') module.exports = {parseColors,luminance,rankPairs};
