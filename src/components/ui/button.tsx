
export default function Button({ caption, className = '', href='#' } : { caption : string, className?: string, href: string }) {
  const cls = ['btn', 'keyboard__button', className].filter(Boolean).join(' ');

  return (
    <button
      className={cls}>
      {caption}
    </button>
  )
}