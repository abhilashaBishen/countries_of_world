# Countries of the World Explorer

A React application that allows users to explore countries by currency code and save their favorite countries.

## Features

- Search for countries by currency code
- View country details including flag, capital, and languages
- Sort countries by name in ascending or descending order
- Mark countries as favorites
- View search history
- Responsive design

## Project Structure

```
src/
├── components/
│   ├── CountryCard.jsx          # Component to display individual country information
│   └── CountriesOfTheWorldApp.jsx # Main application component
├── context/
│   ├── CountryContext.jsx       # Context definition
│   └── CountryContextComponent.jsx # Context provider
├── pages/
│   └── FavioratesCountries.jsx  # Favorites page
├── routes/
│   └── AllRoutes.jsx            # Application routing
├── App.jsx                      # Root component
└── main.jsx                     # Application entry point
```

## Areas for Improvement

1. **Error Handling**:

   - Show user-friendly error messages

2. **Code Quality**:

   - Fix typo in "Favorites" (currently "Faviorates" in some places)
   - Add loading states during API calls

3. **Features**:

   - Add search by country name or region
   - Add the ability to remove favorites

4. **UI/UX**:

   - Improve mobile responsiveness
   - Improve the styling of the favorites button

5. **Performance**:
   - Implement proper key props for mapped elements
   - Consider using React.memo for performance optimization
   - Debounce the search input to reduce API calls
