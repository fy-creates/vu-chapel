/** The same credit line on every page. */
export default function SiteFooter({ className = '' }) {
  return (
    <footer className={`text-center text-xs text-muted ${className}`}>
      Powered by <strong className="font-semibold text-brand-800">Dash &amp; Co.</strong>
      <span aria-hidden="true" className="mx-2.5 text-brand-300">|</span>
      <strong className="font-semibold text-brand-800">FY Creatives</strong>
    </footer>
  )
}
