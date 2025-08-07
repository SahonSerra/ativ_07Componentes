function Sol() {
  const url = 'https://fly.metroimg.com/upload/q_85,w_700/https://uploads.metroimg.com/wp-content/uploads/2025/07/12122118/SOL-25.jpg';

  // componente Sol 
  return (
    <div>
      <h2>Sol:</h2>
      <p>Estrela anã amarela de sequência principal.</p>
      <img src={url} alt="img Sol link" />
    </div>
  );
}

// componente Mercurio 
function Mercurio() {
  const url = 'https://static.mundoeducacao.uol.com.br/mundoeducacao/2025/02/1-planeta-mercurio-o-planeta-do-sistema-solar-mais-proximo-do-sol-no-universo.jpg';

  return (
    <div>
      <h2>Planeta Mercúrio:</h2>
      <p>É o menor planeta do Sistema Solar e o mais próximo do Sol.</p>
      <img src={url} alt="img Mercurio link" />
    </div>
  );
}


export default Sol; // ->> Mostra o Sol 
export { Mercurio }; // ->> Mostra o Mercurio exportação nomeada, por causa das {}  =  exportação nomeada.




