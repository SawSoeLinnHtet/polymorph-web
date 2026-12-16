import React, { useEffect, useRef, useState } from 'react'
import { profiles, posterSet, collections, galleryGroups, asset } from './collection'

const navigation = [['home','Home'], ['band','The band'], ['posters','Posters'], ['gallery','Gallery']]

function Icon({name, size=20}) {
  const shapes = {
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>,
    posters: <><path d="M8.5 19 3 17.4 7 3l4.2 1.2M11 6h10v15H11z"/><path d="M13.8 17.5h4.4M16 9.8v4.8m-1.8-2.4h3.6"/></>,
    x: <path d="m5 5 14 14M5 19 19 5"/>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    plus: <path d="M4 12h16M12 4v16"/>,
    expand: <path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>,
    doc: <path d="M5 2h9l5 5v15H5zM14 2v6h5m-11 5h8m-8 4h6"/>,
    zoom: <><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 10.5h7M10.5 7v7"/></>,
    shrink:<><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 10.5h7"/></>
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>
}

function Brand(){
  return <a href="#home" className="brand" aria-label="Polymorph home"><img width="54" height="54" src="./icon.webp" alt=""/><span>Polymorph</span></a>
}
function PackLink({children, className=''}) {
  return <a className={'button '+className} download="Polymorph-Posters.zip" href={asset('Polymorph.zip')}><Icon name="download" size={19}/>{children}</a>
}
function Header(){
  const [active,setActive] = useState('home')
  const [open,setOpen] = useState(false)
  const opener=useRef()
  useEffect(()=>{
    function track(){
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) { setActive('gallery'); return }
      const anchor = window.innerHeight * .33
      const current=navigation.filter(([id])=>document.getElementById(id).getBoundingClientRect().top <= anchor)
      setActive(current.at(-1)?.[0] || 'home')
    }
    function escape(e){ if(e.key==='Escape'){setOpen(false);opener.current.focus()} }
    function outside(e){if(!e.target.closest('header')) setOpen(false)}
    track()
    const sizeObserver=new ResizeObserver(track)
    sizeObserver.observe(document.body)
    window.addEventListener('scroll',track,{passive:true})
    window.addEventListener('resize',track)
    document.addEventListener('pointerdown',outside)
    if(open) document.addEventListener('keydown',escape)
    return ()=>{
      sizeObserver.disconnect()
      window.removeEventListener('scroll',track)
      window.removeEventListener('resize',track)
      document.removeEventListener('pointerdown',outside)
      document.removeEventListener('keydown',escape)
    }
  },[open])
  return <header onClick={e=>{if(e.target.closest('a'))setOpen(false)}}>
    <div className="shell mast">
      <Brand/>
      <button className="menu-toggle" ref={opener} onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="navigation"><Icon name={open?'x':'menu'} size={25}/></button>
      <nav id="navigation" aria-label="Main" className={open?'open':''}>{navigation.map(([id,title])=>
        <a href={'#'+id} aria-current={id===active?'location':undefined} key={id}>{title}</a>
      )}</nav>
      <PackLink className="head-download">Poster pack</PackLink>
    </div>
  </header>
}

function Hero(){
  return <section id="home" className="hero" aria-label="Polymorph home">
    <img fetchPriority="high" src={asset('photos/blood-moon.webp')} alt="Cyrus, Soul, Saint, Evykian and Innocent against a blood-red moon." className="hero-art" width="1774" height="887"/>
    <div className="hero-content">
      <h1><span className="visually-hidden">POLYMORPH</span><img fetchPriority="high" src={asset('portraits/POLYMORPH.webp')} width="1774" height="887" alt=""/></h1>
      <div className="tagline"><i aria-hidden="true"/>One band. Many forms.<i aria-hidden="true"/></div>
      <div className="hero-actions">
        <a className="button hot" href="#band">Meet the band</a>
        <a className="button ghost" href="#posters"><Icon name="posters" size={18}/>View posters</a>
      </div>
    </div>
  </section>
}

function Heading({children}){
  return <h2><span className="slash" aria-hidden="true"><i/><i/><i/></span>{children}</h2>
}

// Keep direct artwork links usable when JavaScript is off or a link is opened in a new tab.
function ArtworkLink({item, onOpen, children, ...props}){
  function open(event){
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onOpen()
  }
  return <a {...props} href={item.download} aria-haspopup="dialog" onClick={open}>{children}</a>
}

function Band({show}){
  return <section id="band" className="band block">
    <div className="shell">
      <div className="heading">
        <Heading>The band</Heading>
        <p>We’re POLYMORPH, a five-piece rock band open to every genre. Our name comes from polymorphism. One melody can become a piano ballad, a funk groove or a metal riff.</p>
      </div>
      <div className="member-row">{profiles.map((member,i)=>
        <ArtworkLink item={member} key={member.name} className={'member member-'+i} onOpen={()=>show(profiles,i,'Band members')} aria-label={'Meet '+member.name+', '+member.role}>
          <span className="member-art"><img width="1086" height="1448" loading="lazy" src={member.src} alt=""/></span>
          <span className="member-info"><strong>{member.name}</strong><span>{member.role}</span></span>
          <span className="open-mark"><Icon name="plus"/></span>
        </ArtworkLink>)}
      </div>
    </div>
  </section>
}

function Selector({items, value, change, title}){
  return <div className="selector" role="group" aria-label={title}>{items.map(({label},i)=>
    <button key={label} onClick={()=>change(i)} aria-pressed={value===i}>{label}</button>
  )}</div>
}

function Posters({show}){
  const [edition, choose] = useState(0)
  return <section id="posters" className="block posters">
    <div className="shell">
      <div className="heading"><Heading>Posters</Heading><Selector items={collections} value={edition} change={choose} title="Poster edition"/></div>
      {collections.map(({label},index)=>{
        const set = posterSet(index)
        return <div key={label} className="collection" data-active={index===edition}>
          <h3 className="collection-label">{label} edition</h3>
          <div className={'poster-grid edition-'+index}>
            {set.map((item,i)=>
              <ArtworkLink item={item} className="poster" key={item.name} aria-label={'View '+item.name+' poster, '+item.subtitle} onOpen={()=>show(set,i,'Posters')}>
                <img src={item.src} width="1086" height="1448" alt={item.alt} loading="lazy"/>
                <span className="open-mark"><Icon name="expand"/></span>
              </ArtworkLink>)}
          </div>
        </div>
      })}
      <div className="download-strip">
        <div><h3>Signature poster pack</h3><p>Get the lineup, five solo posters and the band logo.</p></div>
        <div className="pack-actions">
          <a className="button ghost" href={asset('Polymorph.pdf')} target="_blank" rel="noopener"><Icon name="doc" size={18}/>View PDF</a>
          <PackLink className="hot">Download ZIP</PackLink>
        </div>
      </div>
    </div>
  </section>
}

function Gallery({show}){
  const [category,setCategory] = useState(0)
  return <section id="gallery" className="gallery block">
    <div className="shell">
      <div className="heading"><Heading>Gallery</Heading>
        <Selector items={galleryGroups} value={category} change={setCategory} title="Gallery collection"/>
      </div>
      {galleryGroups.map(({label,works},index)=>
        <div key={label} className="collection" data-active={index===category}>
          <h3 className="collection-label">{label}</h3>
          <div className={'art-grid group-'+index}>
            {works.map((item,i)=>
              <ArtworkLink item={item} className="artwork" key={item.name} aria-label={'Open '+item.name} onOpen={()=>show(works,i,'Gallery')}>
                <img loading="lazy" src={item.src} alt={item.alt}/>
                <span>{item.name}</span><span className="open-mark"><Icon name="expand"/></span>
              </ArtworkLink>)}
          </div>
        </div>)}
    </div>
  </section>
}

function Viewer({source,close}){
  const {items,start,category} = source
  const [current, select] = useState(start)
  const [zoom,setZoom] = useState(false)
  const modal=useRef(), stage=useRef(), firstTouch=useRef(null)
  const item=items[current]
  const move=amount=>{
    select(n=>(n+amount+items.length)%items.length)
    setZoom(false)
  }
  useEffect(()=>{
    const el=modal.current
    const previous=document.activeElement
    el.showModal()
    document.body.classList.add('no-scroll')
    return ()=>{ el.close(); document.body.classList.remove('no-scroll'); previous?.focus({preventScroll:true}) }
  },[])
  useEffect(()=>{
    if (stage.current) {
      const el=stage.current
      el.scrollLeft = (el.scrollWidth-el.clientWidth)/2
      el.scrollTop = zoom ? (el.scrollHeight-el.clientHeight)*.27 : 0
    }
  },[zoom,current])
  const begin=e=>{firstTouch.current=e.touches.length===1?e.touches[0]:null}
  const end=e=>{
    if(!firstTouch.current || zoom)return
    const x=e.changedTouches[0].clientX-firstTouch.current.clientX
    const y=e.changedTouches[0].clientY-firstTouch.current.clientY
    if(Math.abs(x)>60&&Math.abs(y)<Math.abs(x)*.6) move(x<0?1:-1)
    firstTouch.current=null
  }
  return <dialog ref={modal} aria-labelledby="viewer-title" onCancel={e=>{e.preventDefault();close()}}
    onClick={e=>{if(e.target===modal.current)close()}}
    onKeyDown={e=>{if(zoom)return; if(e.key==='ArrowLeft')move(-1); if(e.key==='ArrowRight')move(1)}}>
    <div className="viewer-inner">
      <button className="close" aria-label="Close" onClick={close}><Icon name="x" size={25}/></button>
      <div className="stage" onTouchStart={begin} onTouchEnd={end}>
        <div ref={stage} className={'image-wrap'+(zoom?' zoomed':'')} key={item.src} tabIndex={zoom?0:undefined}>
          <img src={zoom?item.download:item.src} alt={item.alt} onClick={()=>setZoom(!zoom)}/>
        </div>
        <button className="zoom-button" aria-label={zoom?'Fit image':'Zoom in'} onClick={()=>setZoom(!zoom)}><Icon name={zoom?'shrink':'zoom'}/></button>
      </div>
      <div className="viewer-info">
        <div className="view-copy" aria-live="polite">
          <h2 id="viewer-title">{item.name}</h2>
          <div className="role">{item.subtitle || 'Gallery'}</div>
          {item.description && <p>{item.description}</p>}
        </div>
        <a className="button hot" download={item.filename} href={item.download}><Icon name="download" size={18}/>Download {category==='Gallery'?'image':'poster'}</a>
        <div className="pager">
          <button onClick={()=>move(-1)}>Previous</button>
          <span>{current+1} / {items.length}</span>
          <button onClick={()=>move(1)}>Next</button>
        </div>
      </div>
    </div>
  </dialog>
}

export default function App(){
  const [viewer,setViewer]=useState(null)
  useEffect(()=>{
    const destination=window.location.hash.slice(1)
    if(navigation.some(([id])=>id===destination)){
      document.getElementById(destination)?.scrollIntoView({behavior:'instant'})
    }
  },[])
  const show=(items,start,category)=>setViewer({items,start,category})
  return <>
    <a className="skip" href="#band">Skip to the band</a>
    <Header/>
    <main>
      <Hero/>
      <Band show={show}/>
      <Posters show={show}/>
      <Gallery show={show}/>
    </main>
    <footer><div className="shell footer-inner"><Brand/><span suppressHydrationWarning>© {new Date().getFullYear()} Polymorph</span><a href="#home">Back to top</a></div></footer>
    {viewer && <Viewer source={viewer} close={()=>setViewer(null)}/>}
  </>
}
