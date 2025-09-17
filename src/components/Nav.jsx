const Navigation = () => {
    return (
    <>
    <div className="header">
        <nav className="navbar navbar-expand">
            <div className="container-fluid d-flex justify-content-between">
                <div>
                    <a href="#">
                    <img src="/images/Casa logo.png" alt="facto"/>
                    </a>
                </div>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse d-flex justify-content-center" id="navbarSupportedContent">
                <ul className="navbar-nav d-flex justify-content-between align-items-center">
                    <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="#">Services</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link" href="#">How is works</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link" href="#">Why is different</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link" href="#">Reviews</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link" href="#">Pricing</a>
                    </li>
                    <li className="nav-item">
                    <a className="nav-link" href="#">Contact</a>
                    </li>
                </ul>
                </div>
                <div className="nav-btns">
                    <button type="button" class="btn-in">Sign In</button>
                    <button type="button" class="btn-up">Sign Up</button>
                </div>
            </div>
        </nav>
    </div>
    </>
    );
}

export default Navigation;