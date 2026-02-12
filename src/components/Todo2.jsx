import React from "react";

const Todo2 = () => {
  const [cities, setCities] = React.useState([]);
  const [currentCity, setCurrentCity] = React.useState([]);

  const addCity = () => {
    if (!currentCity.trim() || cities.includes(currentCity)) return;

    setCities((prev) => [...prev, currentCity]);
  };

  const removeCity = (city) => {
    setCities((prev) => prev.filter((c) => c !== city));
  };

  return (
    <div className="min-h-screen text-center mt-10">
      <h1 className="text-4xl text-rose-600">Todo Application (Cities)</h1>
      <div className="flex items-center justify-center gap-5 my-20">
        <input
          type="text"
          placeholder="Enter the city"
          value={currentCity}
          onChange={(e) => setCurrentCity(e.target.value)}
          className="border-2 border-gray-700 rounded-md px-3 py-2 outline-none min-w-100"
        />
        <button
          onClick={addCity}
          className="rounded-xl  px-3 py-2 bg-teal-500 hover:ring-2 transition"
        >
          Add City
        </button>
      </div>

      <div className="-mt-10 flex flex-col items-center justify-center">
        {cities.length === 0 ? (
          <p className="bg-amber-500 px-3 py-2 rounded-xl">
            No Cities added yet
          </p>
        ) : (
          <div className="flex flex-col items-center justify-around min-w-120 gap-5">
            {cities.map((city, index) => {
              return (
                <div className="flex w-full gap-5" key={index}>
                  <div className="flex-1 bg-green-500/30 px-3 py-2 rounded-xl">
                    {city}
                  </div>
                  <button
                    onClick={() => removeCity(city)}
                    className="rounded-xl  px-3 py-2 bg-rose-500 hover:ring-2 transition"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Todo2;
