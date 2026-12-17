import { useEffect, useRef, useState } from 'react'
import Display from './components/Display.jsx'
import SkipLink from './components/SkipLink.jsx'
import { MAX_CLOSET, load, outfitKey, save } from './lib/storage.js'
import { buildOutfits } from './lib/stylist.js'
import Closet from './pages/Closet.jsx'
import Home from './pages/Home.jsx'
import Outfits from './pages/Outfits.jsx'
import Quiz from './pages/Quiz.jsx'

const PAGES = { home: 'Home', quiz: 'Style quiz', outfits: 'Outfits', closet: 'My closet' }
const readPage = () => {
  const page = window.location.hash.slice(1)
  return Object.hasOwn(PAGES, page) ? page : 'home'
}

export default function App() {
  const [page, setPage] = useState(readPage)
  const [data, setData] = useState(load)
  const [notice, setNotice] = useState('')
  const main = useRef(null)
  const firstPage = useRef(page)

  const update = (changes) => {
    const next = { ...data, ...changes }
    setData(next)
    setNotice(save(next) ? '' : 'This browser isn’t saving your work. It will be lost if you close or reload this page.')
  }
  const toggle = (outfit) => {
    const others = data.closet.filter((saved) => outfitKey(saved) !== outfitKey(outfit))
    if (others.length < data.closet.length) update({ closet: others })
    else if (others.length >= MAX_CLOSET) setNotice(`Your closet holds ${MAX_CLOSET} outfits. Take one out first.`)
    else update({ closet: [outfit, ...others] })
  }

  useEffect(() => {
    const onHash = () => setPage(readPage())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  // On a page change, start at the top and tell screen readers where they are.
  useEffect(() => {
    document.title = page === 'home' ? 'Closets by Desmond' : `${PAGES[page]} | Closets by Desmond`
    if (firstPage.current === page) return
    firstPage.current = null
    window.scrollTo(0, 0)
    main.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [page])

  return (
    <>
      <SkipLink />
      <header className="top">
        <div className="wrap wide">
          <div className="top-row">
            <a className="brand" href="#home">Closets by Desmond</a>
            <Display />
          </div>
          <nav aria-label="Main">
            {['quiz', 'outfits', 'closet'].map((key) => (
              <a key={key} href={`#${key}`} aria-current={page === key ? 'page' : undefined}>{PAGES[key]}</a>
            ))}
          </nav>
        </div>
      </header>
      <main ref={main} tabIndex={-1}>
        {notice && <p className="wrap notice" role="alert">{notice}</p>}
        {page === 'home' && <Home hasOutfits={data.outfits.length > 0} />}
        {page === 'quiz' && (
          <Quiz
            answers={data.answers}
            onDone={(answers) => { update({ answers, outfits: buildOutfits(answers) }); window.location.hash = 'outfits' }}
          />
        )}
        {page === 'outfits' && (
          <Outfits
            answers={data.answers} outfits={data.outfits} closet={data.closet}
            onChange={(outfits) => update({ outfits })} onToggle={toggle}
          />
        )}
        {page === 'closet' && <Closet closet={data.closet} fits={data.fits} onToggle={toggle} onFits={(fits) => update({ fits })} />}
      </main>
    </>
  )
}
