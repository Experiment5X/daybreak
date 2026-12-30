import { extraArt } from "./extra-art.ts"
import { islandArt } from "./island-art.ts"
const drawings: Record<string,string> = { ...extraArt,
  peak: `<path fill="#efb569" d="M4 53L28 27 36 31 52 6 64 24 69 22 94 53Z"/>
  <path fill="#b85e39" d="M52 6L46 30 55 25 45 48 75 47 62 33 64 24Z"/>
  <path fill="#fff1cc" d="M52 6L40 25 50 21 54 25 60 18Z"/>`,
  cliff: `<path fill="#f5bd74" d="M4 54L19 37 25 14 33 10 60 8 69 12 75 32 91 44 96 54Z"/>
  <path fill="#c56d41" d="M60 8L57 30 60 39 47 50 82 51 69 32 69 12Z"/>
  <path d="M32 17L27 35M44 14L41 24M51 17L49 34" fill="none"/>`,
  house: `<path fill="#edc28a" d="M15 26H85V54H15Z"/>
  <path fill="#ba5935" d="M7 27L35 11H68L93 27Z"/>
  <path fill="#264e49" d="M22 53V33H36V53ZM44 34H75V44H44Z"/>
  <path stroke="#fff4dc" d="M54 35V43M65 35V43"/>`,
  canyon: `<path fill="#dd8851" d="M2 51V17L22 10 33 30 53 47 67 24 88 16 98 51Z"/>
  <path fill="#f4c279" d="M2 51V17L13 14 17 34 34 51ZM69 48L88 16 98 51Z"/>
  <path fill="#447a67" d="M24 52L34 32 44 52ZM54 51L65 27 76 51Z"/>`,
}

export function illustration(id:string) {
  const foreground = id in islandArt ? "" : `<path fill="#72a17b" d="M3 54Q13 41 26 49Q38 43 49 52Q65 43 71 49Q90 37 97 54Z"/><path d="M14 56L8 44 15 49 17 38 20 51 26 46 21 56Z" fill="#287063"/>`
  return `<svg aria-hidden="true" viewBox="0 0 100 62" fill="none" stroke="#193d36"
    stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4">
    <circle cx="75" cy="16" r="12" fill="#ffb32e" stroke="none"/>
    ${islandArt[id] ?? drawings[id]}${foreground}</svg>`
}
