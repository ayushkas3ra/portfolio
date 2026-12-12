export function Footer({ footer }) {
  const updated = footer.lastUpdated
    ? new Date(`${footer.lastUpdated}T00:00:00`)
    : null
  const formattedDate =
    updated && !Number.isNaN(updated.getTime())
      ? updated.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : null

  return (
    <footer className="footer">
      <p className="footer__note">{footer.note}</p>
      {formattedDate && (
        <p className="footer__updated">Last updated {formattedDate}</p>
      )}
    </footer>
  )
}
