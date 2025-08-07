function Venus() {
  const url ='https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2024/04/Venus.jpg?w=1200&h=900&crop=1';

  // componente Venus
  return (

    <div>
       <h2>Planeta Vênus:  </h2>
       <p>O segundo planeta a partir do Sol, é conhecido por ser o mais quente do nosso sistema solar, 
      com temperaturas superficiais que podem derreter chumbo. </p>

        <img src={url} alt="img Venus link"/>


    </div>
  );
}

// componente Terra
function Terra() {
  const url ='https://ichef.bbci.co.uk/images/ic/512xn/p0ljjl1y.jpg.webp';

  return (
    <div>
      <h2>Planeta Terra:</h2>
       <p> É o terceiro planeta a partir do Sol e o único conhecido por abrigar vida.</p>

      <img src={url} alt="img Terra link"/>

    </div>
  );
}


export default Venus; 
export { Terra }; 