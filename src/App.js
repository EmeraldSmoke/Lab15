import { BrowserRouter } from 'react-router-dom';
import Head from './components/Head';
import Main from './components/Main';
import Footer from './components/Footer';
import './styles.css';

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Head />
        <Main />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
