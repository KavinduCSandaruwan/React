import Card from './components/Card';
import EffectComp from './components/EffectComp';
import './index.css';

function App(){
  return(
    <div>
      <EffectComp/>
      <Card uni="Open University of Sri Lanka"/>
      <Card uni="Colombo"/>
      <Card/>
      <Card/>
      <Card/>
    </div>

  )
}

export default App;