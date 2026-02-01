import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import SearchResult from "./components/SearchResult/SearchResult";
export const BASE_URL = "http://localhost:9000";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState(null);
  const [selectedBtn, setSelectedBtn] = useState();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get(BASE_URL);
        setData(res.data);
        setFilter(res.data);
        setLoading(false);
      } catch (error) {
        setError(error);
      }
    };
    fetchData();
  }, []);

  if (error) {
    <div>{error}</div>;
    return;
  }
  if (loading) {
    <div>{loading}</div>;
    return;
  }

  const searchFood = (e) => {
    const searchValue = e.target.value;
    console.log(searchValue, "hshhsh");

    if (searchValue === "") {
      setFilter(null);
    }
    const filter = data.filter((food) =>
      food.name.toLowerCase().includes(searchValue.toLowerCase()),
    );
    setFilter(filter);
  };

  const filterFood = (type) => {
    if (type === "all") {
      setFilter(data);
      setSelectedBtn("all");
      return;
    }

    const filter = data.filter((food) =>
      food.type.toLowerCase().includes(type.toLowerCase()),
    );
    setFilter(filter);
    setSelectedBtn(type);
  };

  const filterBtns = [
    {
      name: "All ",
      type: "all",
    },
    {
      name: "Breakfast",
      type: "breakfast",
    },
    {
      name: "Lunch",
      type: "lunch",
    },
    {
      name: "Dinner",
      type: "dinner",
    },
  ];

  return (
    <div>
      <div className=" min-h-24 items-center  justify-between p-10 max-w-7xl sm:flex">
        <div>
          <img src="../public/images/logo.svg" alt="" />
        </div>
        <div className="flex items-center justify-center w-full max-w-lg sm:max-w-72 sm:mt-0 mt-5">
          <input
            className="border w-full"
            placeholder="Search Food"
            onChange={searchFood}
          />
        </div>
      </div>
      <div className="mx-auto flex justify-center gap-8 mb-6">
        {filterBtns.map((value, i) => (
          <button
            key={i}
            onClick={() => filterFood(value.type)}
            className={`bg-[#ff4343] rounded-sm pt-1.5 pr-3 pb-1.5 pl-3 cursor-pointer ${
              selectedBtn === value.type
                ? "bg-gray-400 text-white"
                : "bg-[#ff4343] text-white"
            }`}
          >
            {value.name}
          </button>
        ))}
      </div>
      <div>
        <SearchResult data={filter} />
      </div>
    </div>
  );
}

export default App;
