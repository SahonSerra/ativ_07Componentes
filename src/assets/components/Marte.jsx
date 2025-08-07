function Marte() {

    const url ='https://imagens.climatempo.com.br/climapress/galeria/2021/04/750x553_8124a038a0c8cba7399d2e9e8d155934.jpg';

    return(
        <div> 

            <h2>Planeta Marte:  </h2>
            <p>É o quarto planeta a partir do Sol e um dos dois vizinhos planetários mais próximos da Terra.</p>

           
            <img src={url} alt="img Marte link"/>
            

        </div>

    )
}

function Jupiter(){

    const url ='https://starwalk.space/gallery/images/jupiter-guide/1920x1080.jpg';

    return(

        <div>

            <h2>Planeta Júpiter:  </h2>
            <p> É o maior planeta do sistema solar, um gigante gasoso composto principalmente por hidrogênio e hélio</p>

            <img src={url} alt="img Jupiter link"/>

        </div>
    )

}

export default Marte; 
export { Jupiter };