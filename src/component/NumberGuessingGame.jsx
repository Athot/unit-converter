import React, { useState } from "react";

const NumberGuessingGame = () => {
  let ans;
  const lengthUnits = [
    {
      millimeter: 0.001,
      centimeter: 0.01,
      meter: 1,
      kilometer: 1000,
      inch: 0.0254,
      foot: 0.3048,
      yard: 0.9144,
      mile: 1609.34,
    },
  ];

  const weightUnits = [
    {
      milligram: 0.000001,
      gram: 0.001,
      kilogram: 1,
      ounce: 0.0283495,
      pound: 0.453592,
    },
  ];
  const tempUnits = ["Celsius", "Fahrenheit", "Kelvin"];
  const [from, setFrom] = useState(lengthUnits);
  const [fromUnit, setFromUnit] = useState("millimeter");
  const [toUnit, setToUnit] = useState("millimeter");
  const [weightFromUnit, setWeightFromUnit] = useState("milligram");
  const [weightToUnit, setWeightToUnit] = useState("milligram");
  const [tempValFrom, setTempValFrom] = useState("Celsius");
  const [tempValTo, setTempValTo] = useState("Celsius");
  const [activeTab, setActiveTab] = useState("length");
  const [inputVal, setInputVal] = useState();
  const [output, setOutput] = useState();

  // function to call the formula
  const callFormula = (val) => {
    switch (val) {
      case "length":
        convertLength(inputVal, fromUnit, toUnit);
        break;
      case "weight":
        convertWeight(inputVal, weightFromUnit, weightToUnit);
        break;
      case "temperature":
        convertTemp(tempValFrom, tempValTo, inputVal);
        break;
      default:
        console.log("wrong value");
    }
  };
  // https://roadmap.sh/projects/unit-converter
  // convert to length
  function convertLength(value, fromUnit, toUnit) {
    const result = value * (from[0][fromUnit] / from[0][toUnit]);
    setOutput(result);
    return result;
  }

  // convert to weight
  function convertWeight(value, fromUnit, toUnit) {
    if (fromUnit == toUnit) {
      setOutput(value);
      return;
    }
    const result =
      Number(value) * (weightUnits[0][fromUnit] / weightUnits[0][toUnit]);
    setOutput(result);
    return result;
  }

  // function to convertTemp

  function convertTemp(tempValFrom, tempValTo, value) {
    if (tempValFrom === tempValTo) {
      setOutput(value);
      return;
    }
    if (tempValFrom === "Celsius" && tempValTo === "Fahrenheit") {
      ans = (value * 9) / 5 + 32;
      setOutput(ans);
      return;
    }
    if (tempValFrom === "Celsius" && tempValTo === "Kelvin") {
      ans = value + 273.15;
      setOutput(ans);
      return;
    }

    if (tempValFrom === "Fahrenheit" && tempValTo === "Celsius") {
      ans = ((value - 32) * 5) / 9;
      setOutput(ans);
      return;
    }
    if (tempValFrom === "Fahrenheit" && tempValTo === "Kelvin") {
      ans = ((value - 32) * 5) / 9 + 273.15;
      setOutput(ans);
      return;
    }

    if (tempValFrom === "Kelvin" && tempValTo === "Celsius") {
      ans = value - 273.15;
      setOutput(ans);
      return;
    }
    if (tempValFrom === "Kelvin" && tempValTo === "Fahrenheit") {
      ans = ((value - 273.15) * 9) / 5 + 32;
      setOutput(ans);
      return;
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl w-96 p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">Unit Converter</h1>
        <div className="flex justify-around bg-gray-200 rounded-md p-1">
          <button
            onClick={() => {
              setActiveTab("length");
              setOutput("");
            }}
            className={`px-4 py-2 rounded-md ${
              activeTab === "length" ? "bg-blue-500 text-white" : ""
            } cursor-pointer`}
          >
            Length
          </button>

          <button
            onClick={() => {
              setActiveTab("weight");
              setOutput("");
            }}
            className={`px-4 py-2 rounded-md ${
              activeTab === "weight" ? "bg-blue-500 text-white" : ""
            } cursor-pointer`}
          >
            Weight
          </button>

          <button
            onClick={() => {
              setActiveTab("temperature");
              setOutput("");
            }}
            className={`px-4 py-2 rounded-md ${
              activeTab === "temperature" ? "bg-blue-500 text-white" : ""
            } cursor-pointer`}
          >
            Temperature
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-gray-600">Enter the length</label>
          <input
            type="number"
            placeholder="Enter value"
            onChange={(e) => setInputVal(e.target.value)}
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        {activeTab == "length" ? (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-gray-600">Unit to convert from</label>
              <select
                className="border border-gray-300 rounded-md p-2"
                onChange={(e) => setFromUnit(e.target.value)}
              >
                {Object.keys(from[0]).map((unit, index) => (
                  <option key={index} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-600">Unit to convert to</label>
              <select
                className="border border-gray-300 rounded-md p-2"
                onChange={(e) => setToUnit(e.target.value)}
              >
                {Object.keys(from[0]).map((unit, index) => (
                  <option key={index} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : activeTab == "weight" ? (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-gray-600">Unit to convert from</label>
              <select
                className="border border-gray-300 rounded-md p-2"
                onChange={(e) => setWeightFromUnit(e.target.value)}
              >
                {Object.keys(weightUnits[0]).map((unit, index) => (
                  <option key={index} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-600">Unit to convert to</label>
              <select
                className="border border-gray-300 rounded-md p-2"
                onChange={(e) => setWeightToUnit(e.target.value)}
              >
                {Object.keys(weightUnits[0]).map((unit, index) => (
                  <option key={index} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : activeTab == "temperature" ? (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-gray-600">Unit to convert from</label>
              <select
                className="border border-gray-300 rounded-md p-2"
                onChange={(e) => setTempValFrom(e.target.value)}
              >
                {tempUnits.map((unit, index) => (
                  <option key={index} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-gray-600">Unit to convert to</label>
              <select
                className="border border-gray-300 rounded-md p-2"
                onChange={(e) => setTempValTo(e.target.value)}
              >
                {tempUnits.map((unit, index) => (
                  <option key={index} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          ""
        )}

        <button
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition cursor-pointer"
          onClick={() => callFormula(activeTab)}
        >
          Convert
        </button>

        <div className="text-center text-lg font-semibold text-gray-700">
          Result: -- {output}
        </div>
      </div>
    </div>
  );
};

export default NumberGuessingGame;
