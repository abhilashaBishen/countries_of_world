import { Link, Routes, Route } from "react-router-dom";
import CountriesOfTheWorldApp from "../components/CountriesOfTheWorldApp";
import FavioratesCountries from "../pages/FavioratesCountries";

export default function AllRoutes() {
  return (
    <>
      <nav style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/faviorates">FaviroateCourtries</Link>
      </nav>
      <Routes>
        <Route path="/" element={<CountriesOfTheWorldApp />} />
        <Route path="/faviorates" element={<FavioratesCountries />} />
      </Routes>
    </>
  );
}
