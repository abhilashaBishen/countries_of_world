import "./index.css";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import CountriesOfTheWorldApp from "./CountriesOfTheWorldApp";
import CountryContextComponent from "./context/CountryContextComponent";
import FavioratesCountries from "./pages/FavioratesCountries";

export default function CountryApp() {
	return (
		<>
			<CountryContextComponent>
				<BrowserRouter>
					<nav style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
						<Link to="/">Home</Link>
						<Link to="/faviorates">FaviroateCourtries</Link>
					</nav>
					<Routes>
						<Route path="/" element={<CountriesOfTheWorldApp />} />
						<Route path="/faviorates" element={<FavioratesCountries />} />
					</Routes>
				</BrowserRouter>
			</CountryContextComponent>
		</>
	);
}
