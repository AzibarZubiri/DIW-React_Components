export default function FormularioContacto(){
    return(
        <form>
            <div className="mb-3">
                <label for="exampleFormControlInput1" className="form-label">Nombre y apellidos</label>
                <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="Nombre"/>
            </div>
            <div className="mb-3">
                <label for="myTextarea" className="form-label">Déjanos tu comentario</label>
                <textarea className="form-control" id="myTextarea" rows="8"></textarea>
            </div>
            <div className="d-grid gap-2">
                <button className="btn misBotones" type="button">Enviar</button>
                <button className="btn misBotones" type="button">Limpiar</button>
            </div>
        </form>
    );
}