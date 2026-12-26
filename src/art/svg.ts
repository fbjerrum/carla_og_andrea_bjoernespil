export function svg(width: number, height: number, body: string, scale = 1) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width * scale}" height="${height * scale}" viewBox="0 0 ${width} ${height}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
}

export function at(x: number, y: number, scale: number, body: string, angle = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`
}

export function repeat(count: number, draw: (index: number) => string) {
  return Array.from({ length: count }, (_, i) => draw(i)).join('')
}

export function flower(color = '#fffdeb') {
  return `<g stroke="none" fill="${color}">${repeat(5, i => `<ellipse cy="-5.5" rx="3.4" ry="5" transform="rotate(${72 * i})"/>`)}
    <circle r="4" fill="#ffb62b"/><circle cy="-1" r="2.7" fill="#ffe667"/></g>`
}
