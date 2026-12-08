// See What They See —— 这一页就是那份 PDF 本身：12 页按顺序铺成一长条，往下滚就是翻页。
//
// 想换 PDF / 加减页数：把新 PDF 每页导成 2400px 宽的 .webp，丢进 src/assets/swts/，
// 文件名按顺序叫 01.webp、02.webp…… 就行，这个文件一个字都不用改（下面是按文件名自动读的）。
// 导出命令（poppler）：pdftoppm -r 150 -png "xxx.pdf" page
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Reveal from '../components/Reveal'

// 按文件名顺序把 src/assets/swts/ 里的图全部读进来
const slideFiles = import.meta.glob('../assets/swts/*.webp', { eager: true, import: 'default' })
const slides = Object.keys(slideFiles)
  .sort()
  .map((k) => slideFiles[k])

function SeeWhatTheySee() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />

      <div className="container-fluid mt-10 pb-20">
        {slides.map((src, i) => (
          <Reveal key={i} strong className={i === 0 ? '' : 'mt-4'}>
            <img
              src={src}
              alt={`See What They See — page ${i + 1}`}
              width={2400}
              height={1350}
              loading={i < 2 ? 'eager' : 'lazy'}
              className="block w-full"
            />
          </Reveal>
        ))}
      </div>

      <Footer light />
    </div>
  )
}

export default SeeWhatTheySee
