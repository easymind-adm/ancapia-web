
export default function Button({ caption, className = '', href='#' }) {
  const cls = ['btn', 'keyboard__button', className].filter(Boolean).join(' ');

  return (
    <button
      className={cls}>
      {caption}
    </button>
  )
}