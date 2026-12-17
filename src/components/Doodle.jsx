import { useSettings } from '../context/SettingsContext.jsx'
import { img } from '../lib.js'

// the animated drawing. Pausing motion swaps it for a still frame.
export default function Doodle() {
  const { state } = useSettings()
  return (
    <img
      src={img(state.motion === 'on' ? 'petting-doodle.gif' : 'petting-doodle.png')}
      alt="Line drawing of a girl with bangs and long wavy hair, in a hoodie and jeans, petting a Labrador"
      style={{ width: '100%', height: 'auto' }}
    />
  )
}
