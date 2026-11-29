function fail(message) {
    throw new Error(message);
}
const lines = text => text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
export function transform(s) {
    if (!s.trim()) fail('Enter some source text.');
    return lines(s).map(l => {
        const u = new URL(l);
        if (!['http:', 'https:'].includes(u.protocol)) fail('Expected HTTP links');
        if (!u.search) return u.href;
        const q = u.href.indexOf('?'),
            h = u.href.indexOf('#', q),
            end = h < 0 ? u.href.length : h;
        const keep = u.href.slice(q + 1, end).split('&').filter(part => {
            let k = part.split('=')[0];
            try {
                k = decodeURIComponent(k.replaceAll('+', ' '))
            } catch {}
            return !(/^utm_/i.test(k) || ['fbclid', 'gclid', 'msclkid'].includes(k.toLowerCase()))
        });
        return u.href.slice(0, q) + (keep.length ? '?' + keep.join('&') : '') + u.href.slice(end)
    }).join('\n')
}
