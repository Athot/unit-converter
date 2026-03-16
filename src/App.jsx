import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NumberGuessingGame from "./component/NumberGuessingGame";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NumberGuessingGame />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
