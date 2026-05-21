import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

function SearchBar({ onSearch, onClear, loading }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(username);
  };

  const clearInput = () => {
    setUsername("");
     onClear();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 w-full"
    >
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="flex-1 bg-white border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black"
      />

      <button
        type="submit"
        disabled={loading}
className="px-6 py-4 rounded-2xl bg-black text-white flex items-center gap-2 hover:opacity-90 transition disabled:opacity-50"      >
        <FiSearch />
        {loading ? "Loading..." : "Analyze"}
      </button>

      <button
        type="button"
        onClick={clearInput}
        className="px-5 py-4 rounded-2xl border border-gray-200 bg-white hover:bg-gray-100 transition"
      >
        <FiX />
      </button>
    </form>
  );
}

export default SearchBar;