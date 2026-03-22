import { SlideDeck } from './core';
import { chapterStarts, slides } from './slides';

function App() {
  return <SlideDeck chapterStarts={chapterStarts}>{slides}</SlideDeck>;
}

export default App;
