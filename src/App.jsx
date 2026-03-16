import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import WeightScreen from "./component/WeightScreen";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WeightScreen />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
