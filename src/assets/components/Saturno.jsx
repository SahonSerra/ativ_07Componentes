function Sartuno() {

   const url ='https://starwalk.space/gallery/images/saturn-planet-guide/1920x1080.jpg';

  
  return (
    <div>

        <h2>Planeta Saturno:  </h2>
        <p>  É o sexto planeta a partir do Sol e o segundo maior do Sistema Solar,
            conhecido por seu distinto sistema de anéis.</p>

        <img src={url} alt="img Jupiter link"/>

      
    </div>
  );

}


function Urano() {

   const url ='https://img.odcdn.com.br/wp-content/uploads/2023/08/urano.jpg';

  return (

    <div>

      <h2>Planeta Urano: </h2>
      <p>É o sétimo planeta a partir do Sol e o terceiro maior do sistema solar, com um diâmetro de cerca de quatro vezes o da Terra.</p>

      <img src={url} alt="img Urano link"/>
      
    </div>
  );
}

function Netuno(){

    const url ='https://s4.static.brasilescola.uol.com.br/be/2022/08/1-planeta-netuno.jpg';

    return(
        <div>

            <h2>Planeta Netuno: </h2>
            <p>É o oitavo planeta do Sistema Solar, conhecido por sua cor azul e ventos fortes.</p>

            <img src={url} alt="img Netuno link"/>

        </div>


    )



}




export default Sartuno;
export { Urano , Netuno}; 




