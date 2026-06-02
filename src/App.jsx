import React from 'react'
import { Nav }      from './components/Nav'
import { Hero }     from './components/Hero'
import { Badges }   from './components/Badges'
import { MenuBook } from './components/MenuBook'
import { Gallery }  from './components/Gallery'
import { Contact }  from './components/Contact'
import { Footer }   from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Badges />
      <MenuBook />
      <Gallery />
      <Contact />
      <Footer />
    </>
  )
}
