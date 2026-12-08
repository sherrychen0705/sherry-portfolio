import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import HiveAi from './pages/HiveAi'
import Nexus from './pages/Nexus'
import Skinlab from './pages/Skinlab'
import Globbbe from './pages/Globbbe'
import Omnicom from './pages/Omnicom'
import SeeWhatTheySee from './pages/SeeWhatTheySee'
import JakafiNew from './pages/JakafiNew'
import JakafiBackup from './pages/JakafiBackup'
import Niktimvo from './pages/Niktimvo'
import Kevzara from './pages/Kevzara'
import Lepal from './pages/Lepal'
import NewProject from './pages/NewProject'
import NewProject2 from './pages/NewProject2'
import NewProject3 from './pages/NewProject3'
import NewProject4 from './pages/NewProject4'
import NewProject5 from './pages/NewProject5'
import NewProject6 from './pages/NewProject6'
import CustomCursor from './components/CustomCursor'
// 首访 loading 动画暂时停用，import 一并注释掉（否则 lint 会报未使用）。
// 想恢复：把这行和下面 <LoadingScreen /> 那行的注释一起去掉。
// import LoadingScreen from './components/LoadingScreen'

// ── Jakafi 版本开关 ──────────────────────────────────────────
// /jakafi 这个地址打开哪一版：
//   JakafiNew    = 新版（现在用的）
//   JakafiBackup = 改版之前的旧版
// 要换回旧版，把下面这行改成 JakafiBackup 就行，别的都不用动。
const JAKAFI_LIVE = JakafiNew

function App() {
  return (
    <BrowserRouter>
      {/* 首访 loading 动画暂时停用。组件本身保留在
          src/components/LoadingScreen.jsx，没有删。
          想恢复：去掉这行和顶部 import 那行的注释。 */}
      {/* <LoadingScreen /> */}
      <CustomCursor />
      <Routes>
        {/* 三个地址用同一个 key：点 filter 切换地址时页面不会整个重建，山丘动画和滚动位置都保留 */}
        <Route path="/" element={<Home key="home" />} />
        <Route path="/product" element={<Home key="home" />} />
        <Route path="/branding" element={<Home key="home" />} />
        {/* About：不再是单独一页，而是首页广告牌点开后的那个画面（见 Home.jsx 的 autoFocus）。
            旧的 AboutMe 页面文件还留在 src/pages/AboutMe.jsx，没有删，想恢复把它挂回这里就行。 */}
        <Route path="/aboutme" element={<Home key="home" />} />
        <Route path="/hiveai" element={<HiveAi />} />
        <Route path="/nexus" element={<Nexus />} />
        <Route path="/skinlab" element={<Skinlab />} />
        <Route path="/globbbe" element={<Globbbe />} />
        <Route path="/omnicom-entry" element={<Omnicom />} />
        {/* Jakafi 有两份：改版前的旧版（JakafiBackup）和现在给大家看的新版（JakafiNew）。
            /jakafi 打开哪一份，由上面的 JAKAFI_LIVE 决定；/jakafi-backup 永远是旧版，自己随时能看。 */}
        <Route path="/jakafi" element={<JAKAFI_LIVE />} />
        <Route path="/jakafi-backup" element={<JakafiBackup />} />
        {/* See What They See：就是那份 PDF，每页一张图竖着铺（src/pages/SeeWhatTheySee.jsx） */}
        <Route path="/see-what-they-see" element={<SeeWhatTheySee />} />
        <Route path="/niktimvo" element={<Niktimvo />} />
        <Route path="/kevzara" element={<Kevzara />} />
        <Route path="/lepal" element={<Lepal />} />
        <Route path="/new-project" element={<NewProject />} />
        <Route path="/new-project-2" element={<NewProject2 />} />
        <Route path="/new-project-3" element={<NewProject3 />} />
        <Route path="/new-project-4" element={<NewProject4 />} />
        <Route path="/new-project-5" element={<NewProject5 />} />
        <Route path="/new-project-6" element={<NewProject6 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
