import SlideDeck from './components/SlideDeck'; // 之前写的翻页逻辑
import { chapterStarts, slides } from './slides';

function App() {
  return <SlideDeck chapterStarts={chapterStarts}>{slides}</SlideDeck>;
}

export default App;
