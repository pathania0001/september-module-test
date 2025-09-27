import React, { useState } from "react";

export default function Main() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [queryFor,setQueryFor] = useState("")
  const [filteredData, setFilteredData] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (pincode.length !== 6 || isNaN(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      setData([]);
      setFilteredData([]);
      return;
    }

    setLoading(true);
    setError("");
    setData([]);
    setFilteredData([]);
    
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const result = await res.json();
       console.log(result)
      if (result[0].Status !== "Success") {
        setError("Couldn't fetch postal data for this pincode.");
        setLoading(false);
        return;
      }
      setQueryFor(pincode);
      setData(result[0].PostOffice);
      setFilteredData(result[0].PostOffice);
      setPincode("")
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (value) => {
    setFilter(value);
    if (!value) {
      setFilteredData(data);
      return;
    }
    const filtered = data.filter((office) =>
      office.Name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 w-full">Enter Pincode</h1>

      {/* Input Section */}
      <div className=" gap-2 mb-4 w-full space-y-2">
        <input
          type="text"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          placeholder="Enter 6-digit Pincode"
          className="border rounded w-full p-2"
        />
        <button
          onClick={fetchData}
          className="bg-black text-white px-[118px] py-4 rounded"
        >
          Lookup
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex items-center gap-2 my-4">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Fetching data...</p>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-red-600 my-4">{error}</p>}

      {/* Filter Input */}
      {data.length > 0 && ( <div className="w-full space-y-2">
        <h1 className="text-2xl font-bold text-center mt-4 mb-2">Result</h1>
        <h3 className="font-bold text-xl m-0">Pincode: {queryFor}</h3>
        <p className="text-xl"><span className="font-bold">Message:</span>Message: Number of pincode(s) found:</p>
        <input
          type="text"
          value={filter}
          onChange={(e) => handleFilter(e.target.value)}
          placeholder="Filter by Post Office Name"
          className="border rounded p-2 mb-4 w-full"
        />
        </div>
      )}

      {/* Results */}
      <div className="grid grid-cols-2  gap-4 w-full">
        {filteredData.length > 0 ? (
          filteredData.map((office, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-4 border"
            >
              <p><strong>Post Office:</strong> {office.Name}</p>
              <p><strong>Pincode:</strong> {office.Pincode}</p>
              <p><strong>District:</strong> {office.District}</p>
              <p><strong>State:</strong> {office.State}</p>
            </div>
          ))
        ) : (
          data.length > 0 && (
            <p className="text-gray-600">
              Couldn't find the postal data you're looking for…
            </p>
          )
        )}
      </div>
    </div>
  );
}
