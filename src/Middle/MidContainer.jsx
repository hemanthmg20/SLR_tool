import "../App.css";
import Search from "./Search/Search.jsx";
import MidSummary from "./Mid-summary";

export default function MidContainer() {
  return (
    <div className="col-span-9 mockup-middle">
      <Search />

      <MidSummary />
    </div>
  );
}
