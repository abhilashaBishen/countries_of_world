import { useContext } from "react";
import CountryCard from "../components/CountryCard";
import { CountryContext } from "../context/CountryContext";

export default function FavioratesCountries() {
	const { favCountries } = useContext(CountryContext);
	console.log("from fav component", favCountries);

	return (
		<>
			<h4>Faviourate Countries</h4>
			{favCountries.length === 0 ? (
				<p>You have no selected fav country</p>
			) : (
				<div>
					{favCountries.map((favCountry, i) => (
						<CountryCard key={i} country={favCountry} />
					))}
				</div>
			)}
		</>
	);
}
