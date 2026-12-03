import Deck from './components/presentation/Deck'
import presentation from './config/presentation'
import gallery from './config/examples/component-gallery'

// ?deck=gallery shows the component gallery (placeholder data).
const decks = { main: presentation, gallery }

export default function App() {
  const key = new URLSearchParams(window.location.search).get('deck') || 'main'
  return <Deck presentation={decks[key] || presentation} />
}
