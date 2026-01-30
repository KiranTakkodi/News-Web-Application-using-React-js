
import { Link, NavLink } from 'react-router-dom';
import "./Navbar.css"
export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode === 'dark' ? 'dark' : 'secondary'} bg-${props.mode === 'dark' ? 'dark' : 'secondary'} sticky-top`}>
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/general"><h3><i className="ri-newspaper-line"></i>NewsApp</h3></NavLink>

        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
         <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/general"
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                General
              </NavLink>

            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/sports">Sports</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/technology">Technology</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/business">Business</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/entertainment">Entertainment</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/health">Health</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/science">Science</NavLink>
            </li>
          </ul>

          {/* 🌙 / ☀ Toggle Button */}
          <div>
            <button
              className={`btn btn-${props.mode === 'dark' ? 'light' : 'dark'}`}
              onClick={() => props.setMode(props.mode === 'dark' ? 'light' : 'dark')}
            >
              {props.mode === 'dark' ? (
                <i className="ri-sun-fill"></i>
              ) : (
                <i className="ri-moon-fill"></i>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}


