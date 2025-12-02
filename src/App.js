import logo from './logo.svg';
import './App.css';
import Loginpage from './components/Login-page/login-page';
import Currentcount from './components/Current count/current-count';
import Maincount from './components/Main count/main-count';
import Lowcharts from './components/Low charts/low-charts';

function App() {

  return (
    <div className="App">
      <div className='pageheader'>
        <h3 className='pagetitle'>Controle de estoque</h3>
      </div>

      {/* <Currentcount/> */}
      <Maincount/>
      <Lowcharts/>

    </div>
  );
}

export default App;
