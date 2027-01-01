import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
import Pt from './Pt'
import En from './En'
import {start} from './features.js'
const english = new URLSearchParams(location.search).get('lang') === 'en'
if (english) {
  document.documentElement.lang = 'en'
  document.title = 'Victor Canoas · Cybersecurity / Blue Team'
}
const root = createRoot(document.getElementById('root')!)
flushSync(() => root.render(english ? <En/> : <Pt/>))
start()
