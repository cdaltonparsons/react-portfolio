import type { AnchorHTMLAttributes } from 'react'

/**
 * A link to another website. It always opens in a new tab, so visitors keep
 * the portfolio open. Use this for every link that leaves the site.
 */
export default function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />
}
