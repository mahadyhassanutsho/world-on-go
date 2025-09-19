const baseURL = "https://openapi.programming-hero.com/api/";

export async function fetchAllCountries() {
  const response = await fetch(`${baseURL}/all`);
  const json = await response.json();
  return json.countries;
}
