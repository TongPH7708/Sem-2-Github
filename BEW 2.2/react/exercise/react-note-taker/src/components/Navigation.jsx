import { Link, NavLink } from 'react-router'

const Navigation = () => {
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <NavLink className={({ isActive }) => (isActive ? "navbar-brand active" : "navbar-brand")} to="/">
                My Notes App
                </NavLink>
                <div className="collapse navbar-collapse">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/">
                        All Notes
                    </NavLink>
                    </li>
                    <li className="nav-item">
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/addNotes">
                        + Add Note
                    </NavLink>
                    </li>
                    <li className="nav-item">
                    <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/categories">
                        Categories
                    </NavLink>
                    </li>
                </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navigation