export default function Navbar(){
    return(
        <nav className="navbar navbar-expand-lg transparente ">
                  <div className="container-fluid ">                    
                      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                      </button>
                    <div className="collapse navbar-collapse" id="navbarNav" >
                      <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                          <a className="nav-link" href="#">Inicio</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Quienes</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Cursos</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Situación</a>
                        </li>

                        <li className="nav-item">
                          <a className="nav-link" href="#">Contacto</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </nav>
    );
}
