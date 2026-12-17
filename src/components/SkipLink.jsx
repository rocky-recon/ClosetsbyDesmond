/** A button, not a #link: the part after # is how this app picks the page. */
export default function SkipLink() {
  return (
    <button type="button" className="button skip" onClick={() => document.querySelector('main').focus()}>
      Skip to the page
    </button>
  )
}
