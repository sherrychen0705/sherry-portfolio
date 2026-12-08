// Jakafi 的「新版」= /jakafi 现在打开的就是这一份，改版就改这个文件。
// 改版之前的那一版原封不动留在 JakafiBackup.jsx（地址 /jakafi-backup）。
// 想换回旧版：改 App.jsx 里 JAKAFI_LIVE 那一行（见那里的注释）。
import { useEffect, useRef, useState } from 'react'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Reveal from '../components/Reveal'
import PageEditor from '../components/PageEditor'
import PasswordGate from '../components/PasswordGate'

import hero from '../assets/jakafi/hero.png'
import liveSiteShot from '../assets/jakafi/live-site-shot.webp'
import dtcSiteShot from '../assets/jakafi/dtc-site-shot.webp'
import lookDark1 from '../assets/jakafi/look-dark-1.png'
import lookLight1 from '../assets/jakafi/look-light-1.png'
import lookDark2 from '../assets/jakafi/look-dark-2.png'
import lookLight2 from '../assets/jakafi/look-light-2.png'
import phone1 from '../assets/jakafi/phone-1.png'
import phone2 from '../assets/jakafi/phone-2.png'
import phone3 from '../assets/jakafi/phone-3.png'
import phone4 from '../assets/jakafi/phone-4.png'
import systemSites from '../assets/jakafi/system-sites.png'
import bannerAnimated from '../assets/jakafi/banner-animated.gif'

const directions = [phone1, phone2, phone3, phone4]

const IMG = 'w-full'

function Heading({ children }) {
  return <h2 className="text-3xl font-bold text-black md:text-4xl">{children}</h2>
}

function Body({ children, className = '' }) {
  return <p className={`mt-6 max-w-4xl text-neutral-600 ${className}`}>{children}</p>
}

function Label({ children }) {
  return <p className="mb-3 text-sm font-semibold text-neutral-500">{children}</p>
}

const NAV_SECTIONS = [
  { id: 'intro', label: 'intro' },
  { id: 'look', label: 'Brand look and feel 3.0' },
  { id: 'system', label: 'Brand system 2.0' },
]

// 右侧滚动联动菜单：外观与 Nexus 的 SectionNav 一致
function SectionNav() {
  const [active, setActive] = useState('intro')

  useEffect(() => {
    const onScroll = () => {
      const offset = 160
      let current = NAV_SECTIONS[0].id
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= offset) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' })
  }

  return (
    <nav
      className="fixed left-6 top-1/2 z-40 hidden w-[156px] -translate-y-1/2 flex-col items-end gap-2.5 text-right lg:flex"
      style={{ fontSize: '13px' }}
    >
      {NAV_SECTIONS.map((s) => {
        const isActive = active === s.id
        return (
          <button key={s.id} type="button" onClick={() => go(s.id)} className="group flex items-center gap-2 leading-none">
            <span
              className={`inline-block shrink-0 rounded-full transition-opacity duration-200 ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ width: '4.5px', height: '4.5px', background: '#5db83c', boxShadow: '0 0 6px 1.5px rgba(93, 184, 60, 0.75)' }}
            />
            <span
              className={`transition-colors group-hover:font-bold group-hover:text-black ${
                isActive ? 'font-bold text-black' : 'font-medium text-[#555f66]'
              }`}
            >
              {s.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

// 实时网站预览。
// 注意：hcp.jakafi.com 返回 x-frame-options: SAMEORIGIN，没法真的用 iframe 嵌进来（会是空白），
// 所以这里是「整页截图放进一个可滚动的圆角框」——看起来、滚起来都像在浏览那个站。
// liveSiteShot = 真站 hcp.jakafi.com/polycythemia-vera/ 的整页长截图（2026-12-07 抓的，
// 1400px 宽、2 倍图抓完再缩到 1860px）。抓的时候只是把 cookie 条和 HCP 弹窗「隐藏」了，
// 没有点同意、也没声明自己是医生。站改版了想更新，重抓一张同宽的长图替换这个文件就行。
const HCP_SITE_URL = 'https://hcp.jakafi.com/polycythemia-vera/'
const DTC_SITE_URL = 'https://www.jakafi.com/polycythemia-vera/'

function LiveSitePreview({ url, host, shot, alt, shotWidth, shotHeight }) {
  return (
    <Reveal strong className="mt-16">
      <div className="mx-auto w-full max-w-[940px]">
        {/* 电脑窗口的样子：深色顶栏（三个圆点 + 网址）+ 下面是网页内容。
            顶栏用深色，不会在白底上留出白边。里面可以上下滚；点一下在新标签打开真站。 */}
        <div className="overflow-hidden rounded-[14px] shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
          <div className="flex items-center gap-2 bg-[#2b2b2e] px-4 py-2.5">
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <span key={c} className="h-[10px] w-[10px] rounded-full" style={{ backgroundColor: c }} />
            ))}
            <span className="ml-3 truncate rounded-md bg-white/10 px-3 py-[3px] text-[12px] text-white/70">
              {host}
            </span>
          </div>
          <div className="h-[560px] overflow-y-auto overscroll-contain bg-neutral-100">
            {/* 链接放在滚动区里面：滚轮照常滚页面，点一下才跳转 */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live relative block cursor-pointer"
              aria-label={`Open ${alt} in a new tab`}
            >
              <img
                src={shot}
                alt={alt}
                width={shotWidth}
                height={shotHeight}
                className="block h-auto w-full align-top"
              />
              {/* 鼠标移上去才出现的提示，跟着滚动一直贴在底部 */}
              <span className="pointer-events-none sticky bottom-5 left-1/2 ml-[-88px] inline-flex w-[176px] items-center justify-center gap-1.5 rounded-full bg-black/75 px-4 py-2 text-[13px] text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/live:opacity-100">
                open live site ↗
              </span>
            </a>
          </div>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 inline-flex items-center gap-1.5 text-[15px] text-neutral-600 transition-colors hover:text-black"
        >
          check out the live site
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
        </a>
      </div>
    </Reveal>
  )
}

function JakafiNew() {
  const contentRef = useRef(null)
  return (
    <PasswordGate title="Jakafi — Incyte">
    <div className="min-h-screen bg-white">
      <NavBar />
      <SectionNav />

      {/* 本地文字编辑器：只有 `npm run dev` 时才挂上，正式构建整段会被摇掉，线上看不到。
          点页面上任意文字直接改，改完点「保存」存进浏览器，刷新不丢。 */}
      {import.meta.env.DEV && (
        <PageEditor rootRef={contentRef} storageKey="jakafi-new" textOnly />
      )}

      <div ref={contentRef}>

      {/* Hero key visual */}
      <div id="intro" className="container-fluid">
        <img src={hero} alt="Jakafi XR key visual" className="w-full" />
      </div>

      {/* About this project */}
      <section className="container-fluid mt-16 text-left">
        <Reveal>
          <Heading>About this project</Heading>
          <Body>
            Jakafi XR is a once-daily, extended-release version of Jakafi, one of Incyte&rsquo;s flagship
            brands. For the launch, I created the visual identity and website design, supporting my
            associate design manager and working closely with art directors, art supervisors, copywriters,
            editorial, and account teams. I partnered with the art leads on early website sketches,
            designed the site across desktop and mobile, built the sitemap and functional annotations, and
            produced a cohesive suite of launch assets that could carry over to other digital tactics.
          </Body>
          <p className="mt-6 max-w-4xl text-sm italic text-neutral-400">
            Please note: although the website is live, some internal materials and process work can&rsquo;t
            be shown here because they contain confidential information.
          </p>
        </Reveal>
      </section>

      {/* Brand look and feel 3.0 */}
      <section id="look" className="container-fluid mt-24 text-left">
        <Reveal>
          <Heading>&ldquo;It&rsquo;s time for a fresh new look.&rdquo;</Heading>
          <Body>
            Guided by art supervisors and design leads, I helped create a new, bolder version of the
            website. It brings a stronger brand presence through high-contrast layouts, cinematic imagery,
            modular content cards, and a clearer hierarchy for clinical data, while keeping the site easy
            to use. Shout-out to Art, who created the powerful hero visuals.
          </Body>
        </Reveal>

        {/* Dark / Light mode desktop directions (2 x 2) */}
        <Reveal strong className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8">
          <div>
            <Label>Dark Mode</Label>
            <img src={lookDark1} alt="Dark mode direction" className={IMG} />
          </div>
          <div>
            <Label>Light Mode</Label>
            <img src={lookLight1} alt="Light mode direction" className={IMG} />
          </div>
          <img src={lookDark2} alt="Dark mode direction" className={IMG} />
          <img src={lookLight2} alt="Light mode direction" className={IMG} />
        </Reveal>

        <Body>
          Next, I helped create variations of the look and feel, exploring how different levels of
          contrast, color intensity, imagery, and layout structure could shift the tone of the experience.
          Through these explorations, the art and XD teams focused on making key information stand out
          while keeping the overall page clear, engaging, and memorable.
        </Body>

        {/* Four additional direction mockups */}
        <Reveal strong className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {directions.map((src, i) => (
            <img key={i} src={src} alt={`Visual direction ${i + 1}`} className={IMG} />
          ))}
        </Reveal>

        {/* KOL 视频那段文字 + 3×3 的九张图已删（只删了新版；旧版 JakafiBackup.jsx 里还在）。
            banners 这组图的 import 也一起去掉了，想加回来从备份那份复制过来就行。 */}

        <LiveSitePreview
          url={HCP_SITE_URL}
          host="hcp.jakafi.com/polycythemia-vera/"
          shot={liveSiteShot}
          alt="Jakafi HCP site"
          shotWidth={1860}
          shotHeight={5818}
        />
      </section>

      {/* Brand system 2.0 */}
      <section id="system" className="container-fluid mt-24 text-left">
        <Reveal>
          <Heading>Brand system 2.0</Heading>
          <Body>
            We carried the visual identity over to the DTC site, giving it a lighter, more airy
            overall look.
          </Body>
        </Reveal>

        <Reveal strong className="mt-12">
          <img src={systemSites} alt="V2 brand system applied across the Jakafi sites" className={IMG} />
        </Reveal>

        <LiveSitePreview
          url={DTC_SITE_URL}
          host="www.jakafi.com/polycythemia-vera/"
          shot={dtcSiteShot}
          alt="Jakafi patient site"
          shotWidth={1860}
          shotHeight={5390}
        />

        <Reveal strong className="mt-16">
          <img src={bannerAnimated} alt="Animated banner campaign" className={IMG} />
        </Reveal>
      </section>

      </div>

      <Footer light />
    </div>
    </PasswordGate>
  )
}

export default JakafiNew
