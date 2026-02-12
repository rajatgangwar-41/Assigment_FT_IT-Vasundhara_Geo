import React from "react";

const Todo = () => {
  const [cities, setCities] = React.useState([]);
  const [city, setCity] = React.useState("");

  const addCity = () => {
    if (!city.trim()) return;

    setCities((prev) => [...prev, city]);
    setCity("");
  };

  const removeCity = (currentCity) => {
    setCities((prev) => prev.filter((prev) => prev !== currentCity));
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full rounded-xl bg-white p-6">
        <h2 className="text-xl"> City Todo</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter the city"
            className="flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-blue-400"
          />
          <button
            onClick={addCity}
            className="rounded-lg bg-blue-500 px-4 py-2 text-lg hover:bg-blue-700"
          >
            Add City
          </button>
        </div>
      </div>
      {cities.length === 0 ? (
        <p className="text-sm text-gray-800 text-center">No cities added yet</p>
      ) : (
        <ul className="space-y-2">
          {" "}
          {cities?.map((city, index) => {
            return (
              <div className="flex gap-10">
                <li
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2 hover:scale-110"
                >
                  <span className="text-sm text-gray-700"> {city}</span>
                </li>
                <button
                  onClick={() => removeCity(city)}
                  className="text-sm text-red-500 font-medium"
                >
                  Remove City
                </button>
              </div>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Todo;
