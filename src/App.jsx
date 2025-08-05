import './App.css';
import Sol from './assets/components/Sol';
import Mercurio from './assets/components/Mercurio';
import Venus from './assets/components/Venus';
import Terra from './assets/components/Terra';
import Marte from './assets/components/Marte';
import Jupiter from './assets/components/Jupiter';
import Saturno from './assets/components/Saturno';
import Urano from './assets/components/Urano';
import Netuno from './assets/components/Netuno';


function App() {
  

  return (

    <div className='App'>

      <h1>Sistema Solar </h1>
      <p>Exemplo prático do uso de componentes: </p> 

      <br/> 
      
      <Sol/>

      <br/>

      <Mercurio/>

      <br/>

      <Venus/>

      <br/>

      <Terra/>

      <br/>

      <Marte/>

      <br/>

      <Jupiter/>

      <br/>

      <Saturno/>

      <br/>

      <Urano/>

      <br/>

      <Netuno/>

    </div>
    
  )
}

export default App
