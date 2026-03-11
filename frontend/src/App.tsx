import './App.css'
import QuoteBox from './components/quotebox';

function App() {

  return (
    <>
      <div>
        <a href="index.html">
          <h1>
            TF2Quotes
          </h1>
        </a>
      </div>
      <QuoteBox username={'Quamsi'} quote={'Chainster : youll get used to it'} imageLink={'https://steamcommunity.com/sharedfiles/filedetails/?id=3681697301'} />
      <QuoteBox username={'Quamsi'} quote={'Chainster : youll get used to it'} imageLink={''} />
    </>
  )
}

export default App
