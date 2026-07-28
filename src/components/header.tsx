import { IoSearchSharp } from "react-icons/io5";
import { BsSearch } from "react-icons/bs";

interface HeaderProps {
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}
const Header = ({ setSearch, handleSubmit }: HeaderProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <>
      <div className="w-full p-2 lg:py-3 xl:py-4 flex justify-center gap-2 bg-transparent shadow-sm transition-all duration-300 hover:shadow-md md:h-15 lg:h-20 xl:h-20">
        <form
          className="flex justify-center w-full max-w-7xl sm:w-3/4 relative z-0 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.01]"
          onSubmit={handleSubmit}
        >
          <IoSearchSharp className="absolute left-4 top-1/2 -translate-y-1/2 text-xl z-1 text-white [text-shadow:2px_2px_5px_rgba(0,0,0,0.7)]" />
          <input
            type="search"
            onChange={handleChange}
            placeholder="Search for a city..."
            className="caret-white placeholder:text-gray-50  text-white placeholder:[text-shadow:2px_2px_5px_rgba(0,0,0,0.7)] p-2 pl-12 w-full rounded-l-2xl focus:placeholder-transparent focus:outline-none shadow-md sm:text-lg  border border-white/40"
          />
          <button
            className="flex items-center gap-2 cursor-pointer bg-[#DCEBFA] w-fit px-4 rounded-r-2xl shadow-md sm:text-lg backdrop-blur-sm border border-white/20"
            type="submit"
          >
            <BsSearch /> Search{" "}
          </button>
        </form>
      </div>
    </>
  );
};

export default Header;
