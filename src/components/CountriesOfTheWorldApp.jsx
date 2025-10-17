/* eslint-disable*/
import { useContext, useEffect, useRef, useState } from "react";
import CountryCard from "./CountryCard";
import { CountryContext } from "../context/CountryContext";
export default function CountriesOfTheWorldApp() {
	const [currency_code, setCurrency_code] = useState("");
	const [error, setError] = useState("");
	const [fetchedCountries, setFetchedCountries] = useState([]);
	const { searchHistory, addToSearchHistory } = useContext(CountryContext);
	const inputRef = useRef();

	async function getTheCountryDetail() {
		if (currency_code.trim() === "") return;
		addToSearchHistory(currency_code);

		const fetchedData = await fetch(
			`https://restcountries.com/v3.1/currency/${currency_code}`
		);
		const data = await fetchedData.json();

		if (data.status !== 404) {
			setFetchedCountries(data);
			setError("");
		} else {
			setError("Enter valid country code");
			setFetchedCountries([]);
		}
	}

	useEffect(() => {
		inputRef.current.focus();
	}, []);

	const handleFocus = () => {
		inputRef.current.style.border = "5px solid  red";
	};

	const handleBlur = () => {
		inputRef.current.style.border = "1px solid gray";
	};

	useEffect(() => {
		let timerId = 0;

		timerId = setTimeout(() => {
			console.log("now api call");
			getTheCountryDetail();
		}, 1000);

		return () => {
			clearTimeout(timerId);
		};
	}, [currency_code]);

	function handleAscenBtnClick(e) {
		console.log("this is gtarget va lue", fetchedCountries);
		const newfetechedCountries = [...fetchedCountries];
		newfetechedCountries.sort((a, b) => {
			let firstA = a.name.common.split(" ")[0].toLowerCase();
			let firstB = b.name.common.split(" ")[0].toLowerCase();
			return firstA.localeCompare(firstB);
		});
		setFetchedCountries(newfetechedCountries);
	}
	function handleDecenBtnClick(e) {
		const newfetechedCountries = [...fetchedCountries];
		newfetechedCountries.sort((b, a) => {
			let firstA = a.name.common.split(" ")[0].toLowerCase();
			let firstB = b.name.common.split(" ")[0].toLowerCase();
			return firstA.localeCompare(firstB);
		});
		setFetchedCountries(newfetechedCountries);
	}
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "row",
				justifyContent: "space-around",
			}}>
			<div>
				<h3>Countries Of The World</h3>
				<div>
					<input
						type="text"
						value={currency_code}
						onChange={(e) => setCurrency_code(e.target.value)}
						ref={inputRef}
						style={{ border: "1px solid gray", outline: "none" }}
						onFocus={handleFocus}
						onBlur={handleBlur}
					/>
					<div>
						<h5>Sort Countries by Their Nmae</h5>
						<span>
							<button onClick={(e) => handleAscenBtnClick(e)}> asce ⬇️</button>{" "}
							<button onClick={(e) => handleDecenBtnClick(e)}>desc ⬆️</button>
						</span>
					</div>
				</div>
				<div>
					{fetchedCountries.map((country, index) => (
						<CountryCard country={country} />
					))}
					{error && <div>{error}</div>}
				</div>
			</div>
			<div>
				<h4>History Section</h4>
				<ul>
					{searchHistory.map((item, index) => (
						<li key={index}>{item}</li>
					))}
				</ul>
			</div>
		</div>
	);
}
