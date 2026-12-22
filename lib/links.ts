/** True for absolute http(s) URLs, which open in a new tab. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** True for mailto: and tel: links, which use a plain anchor. */
export function isProtocolLink(href: string): boolean {
  return /^(mailto|tel):/i.test(href);
}
