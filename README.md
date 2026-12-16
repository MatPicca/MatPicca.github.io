# Portfolio

Source of [matpicca.github.io](https://matpicca.github.io), the portfolio of Matteo Piccagnoni, data and BI analyst in Copenhagen.

- `index.html`: the home page, with no build step
- `projects/`: one page for each main project, with shared `site.css` and `site.js`
- `img/`: figures from the projects
- `energy.json`: hourly price and CO2 intensity for Denmark in 2024, rounded, from Energinet's [Energi Data Service](https://www.energidataservice.dk/). The analysis is in [Denmark_Clean_vs_Cheap_el](https://github.com/MatPicca/Denmark_Clean_vs_Cheap_el).

To preview it locally, run `python3 -m http.server` in this folder and open `http://localhost:8000`.
