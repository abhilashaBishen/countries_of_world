// import { useState } from "react";
import { useContext } from "react";
import { CountryContext } from "../context/CountryContext";

export default function CountryCard({ country }) {
	const { favCountries, addFavCountries } = useContext(CountryContext);
	const faviorates = favCountries.map((fav) => fav.name.common);
	
	function handleFavBtnClick(e, country) {
		addFavCountries(country);
	}

	return (
		<>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					border: "2px solid gray",
					backgroundColor: faviorates?.includes(country.name.common)
						? "pink"
						: "",
				}}>
				<div style={{ width: "200px", height: "250px" }}>
					<img src={country.flags.png} />
				</div>
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						border: "1px solid gray",
					}}>
					<div>Name: {country.name.common}</div>
					<div>Capital: {country.capital[0]}</div>
					<div>Language: {JSON.stringify(country.languages)}</div>
					<span
						style={{
							cursor: "pointer",
							border: "1px solid brown",
							backgroundColor: "lightPink",
							width: "70px",
						}}
						onClick={(e) => handleFavBtnClick(e, country)}>
						{" "}
						favirates: ❤️{" "}
					</span>
				</div>
			</div>
		</>
	);
}
