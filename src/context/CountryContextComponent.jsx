import { useState } from "react";
import { CountryContext } from "./CountryContext";

export default function CountryContextComponent({ children }) {
	const [searchHistory, setSearchHistory] = useState([]);
	const [favCountries, setFavCountries] = useState([]);
	
	const addToSearchHistory = (searchTerm) => {
		setSearchHistory((prev) => {
			const newHistory = [searchTerm, ...prev];

			const lastFive = newHistory.slice(0, 5);

			return lastFive;
		});
	};

	const addFavCountries = (country) => {
		setFavCountries((prev) => {
			const duplicate = [...prev].some(
				(ele, i) => ele.name.common === country.name.common
			);
			if (duplicate) {
				return [...prev];
			} else {
				return [...prev, country];
			}
		});
	};

	console.log("this is list of fav countres", favCountries);

	return (
		<CountryContext.Provider
			value={{
				searchHistory,
				addToSearchHistory,
				favCountries,
				addFavCountries,
			}}>
			{children}
		</CountryContext.Provider>
	);
}
