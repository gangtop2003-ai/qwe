import { NavLink } from "react-router-dom";
function Nav(){
return(
    <nav className="nav">
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        Home
      </NavLink>
      <NavLink
        to="/seek"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Seek
      </NavLink>
      <NavLink
        to="/Arsenal"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Arsenal
      </NavLink>
      <NavLink
        to="/national"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        National
      </NavLink>
    </nav>
)
}

export default Nav;