import { Suspense } from "react";

import "./App.css";
import { fetchAllCountries } from "../../lib/data";
import List from "../Generic/List";
import Spinner from "../Spinner/Spinner";
import Country from "../Country/Country";

export default function App() {
  return (
    <>
      <h1>World On Go</h1>
      <Suspense fallback={<Spinner />}>
        <List
          promise={fetchAllCountries()}
          component={Country}
          propName={"country"}
        />
      </Suspense>
    </>
  );
}
