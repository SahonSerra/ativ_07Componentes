import './App.css';
import Sol, { Mercurio } from './assets/components/Sol';
import Venus, { Terra } from './assets/components/Venus';
import Marte, { Jupiter } from './assets/components/Marte';
import Sartuno, { Urano, Netuno } from './assets/components/Saturno';




 

function App() {
  return (

    <div className='App'>

      <h1>Sistema Solar</h1>
      <p>Exemplo prático do uso de componentes:</p>



      <Sol />


      <Mercurio />

      <Venus />

      <Terra />

      <Marte />

      <Jupiter />

      <Sartuno />

      <Urano />

      <Netuno />








    </div>





  );
}

export default App;