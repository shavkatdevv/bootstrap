import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div className="App">
      <nav class="navbar navbar-expand-lg navbar-light bg-dark">
        <div class="container">
          <a class="navbar-brand text-white" href="#">
            Start Bootstrap
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavDropdown">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a
                  class="nav-link active text-white"
                  aria-current="page"
                  href="#"
                >
                  Home
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link text-white" href="#">
                  Features
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link text-white" href="#">
                  Pricing
                </a>
              </li>
              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle text-white"
                  href="#"
                  id="navbarDropdownMenuLink"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown link
                </a>
                <ul
                  class="dropdown-menu"
                  aria-labelledby="navbarDropdownMenuLink"
                >
                  <li>
                    <a class="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="bg-light p-5 text-center border-bottom">
        <h1 className="fw-bold">Welcome to Porsche Home!</h1>
        <p>You can see Porsche's some popular models</p>
      </div>
      <div className="container p-3">
        <div className="row border-bottom">
          <div className="col-12 p-2">
            <div class="card">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUh-a8H5G7op9ARWCBYaZImYlvOWxweInEzw&s"
                class="card-img-top"
                alt="..."
              />
              <div class="card-body">
                <h5 class="card-title">Porche logo</h5>
                <p class="card-text">
                  You can see porsche logo
                </p>
                <a href="#" class="btn btn-primary">
                  About machine
                </a>
              </div>
            </div>
          </div>
          <div className="col-sm-6 col-12 p-2">
            <div class="card">
              <img
                src="https://cdn.elferspot.com/wp-content/uploads/2024/09/08/vorne-links-scaled.jpg?class=xl"
                class="card-img-top"
                alt="..."
              />
              <div class="card-body">
                <h5 class="card-title">Porsche 991 Carrere S 2012</h5>
                <p class="card-text">
                  You can see white color machine of porsche model
                </p>
                <a href="#" class="btn btn-primary">
                  About machine
                </a>
              </div>
            </div>
          </div>
          <div className="col-sm-6 col-12 p-2">
            <div class="card">
              <img
                src="https://hips.hearstapps.com/mtg-prod/65ca9f0aa7a49e000887d6f0/2012-porsche-911-club-coupe-front-three-quarter.jpg?w=768&width=768&q=75&format=webp"
                class="card-img-top"
                alt="..."
              />
              <div class="card-body">
                <h5 class="card-title">Porche caiman</h5>
                <p class="card-text">
                  You can see black color and height smaller than other type of porsche
                </p>
                <a href="#" class="btn btn-primary">
                  About machine
                </a>
              </div>
            </div>
          </div>
          <div className="col-sm-6 col-12 p-2">
            <div class="card">
              <img
                src="https://thumbs.dreamstime.com/b/brussels-motor-show-porche-porsche-race-car-displayed-features-sleek-design-striking-black-metallic-silver-430846695.jpg"
                class="card-img-top"
                alt="..."
              />
              <div class="card-body">
                <h5 class="card-title">Porche Stock</h5>
                <p class="card-text">
                  This machine has tuninged for race
                </p>
                <a href="#" class="btn btn-primary">
                  About machine
                </a>
              </div>
            </div>
          </div>
          <div className="col-sm-6 col-12 p-2">
            <div class="card">
              <img
                src="https://miglior.co.uk/wp-content/uploads/2019/10/237-8377.jpg"
                class="card-img-top"
                alt="..."
              />
              <div class="card-body">
                <h5 class="card-title">Porche GT3RS</h5>
                <p class="card-text">
                  It looks like to sold for avto city
                </p>
                <a href="#" class="btn btn-primary">
                  About machine
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex p-2 justify-center">
          <nav aria-label="Page navigation example">
  <ul class="pagination">
    <li class="page-item"><a class="page-link" href="#">Never</a></li>
    <li class="page-item"><a class="page-link active" href="#">1</a></li>
    <li class="page-item"><a class="page-link" href="#">2</a></li>
    <li class="page-item"><a class="page-link" href="#">3</a></li>
    <li class="page-item"><a class="page-link" href="#">...</a></li>
    <li class="page-item"><a class="page-link" href="#">15</a></li>
    <li class="page-item"><a class="page-link" href="#">Next</a></li>
  </ul>
 </nav>
        </div>
      </div>
      <div className="bg-dark p-5 text-center">
        <p className="text-white mb-0">Copyright © Your Website 2026</p>
      </div>
    </div>
  );
}

export default App;
