import { bear } from './landscape.ts'
import { svg } from './svg.ts'

export const critters = {
  bear: svg(160, 185, bear),
  boar: svg(90, 70, `<g stroke="#543539" stroke-width="3">
    <path fill="#9b6453" d="M9 49L10 65H24L28 54H60L64 65H78L79 46Z"/>
    <rect x="6" y="10" width="77" height="50" rx="24" fill="#95604c"/>
    <path d="M21 23L12 3L33 11M68 23L77 3L56 11" fill="#d18a72"/>
    <path d="M34 10L29 2L43 6L48 2L55 10" fill="#644039"/>
    <path d="M26 30h0M64 30h0" stroke-width="7"/>
    <path fill="#fff5db" d="M30 45L13 37Q12 56 32 54M60 45L77 37Q78 56 58 54"/>
    <rect x="27" y="35" width="36" height="21" rx="10" fill="#f7aa99"/>
    <path d="M39 44v4M51 44v4" stroke-width="5"/></g>`),
  rabbit: svg(64, 80, `<g stroke="#745453" stroke-width="3" fill="#fff9ed">
    <ellipse cx="31" cy="58" rx="21" ry="20"/><circle cx="54" cy="64" r="8"/>
    <ellipse cx="20" cy="25" rx="9" ry="23"/><ellipse cx="43" cy="25" rx="9" ry="23"/>
    <path d="M20 12V26M43 12V26" stroke="#ffb1b7" stroke-width="7"/>
    <rect x="5" y="26" width="53" height="37" rx="18"/>
    <path d="M19 43h0M44 43h0" stroke-width="7"/>
    <path d="M28 49H35L32 52Z" stroke="#ea7886"/></g>`),
}
