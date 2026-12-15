import { Link, NavLink } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
	const links = [
		{ name: "Home", path: "/" },
		{ name: "Notes", path: "/notes" },
	];

	return (
		<nav className="navbar navbar-expand-lg navbar-dark app-navbar">
			<div className="container">
				<Link className="navbar-brand fw-bold" to="/">
					<span className="brand-mark">{"</>"}</span>
					MyNotes App
				</Link>
				<div className="d-flex align-items-center ms-auto">
					{links.map((x) => (
						<Link
							key={x.path}
							className="navbar-brand fw-bold mb-0 ms-3"
							to={x.path}
						>
							{x.name}
						</Link>
					))}
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
