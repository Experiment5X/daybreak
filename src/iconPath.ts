export function iconPath(slug: string, icon: string) {
  return icon === 'visitor-center'
    ? '/visitor-center.svg'
    : '/parks/' + slug + '/' + icon + '.svg'
}
