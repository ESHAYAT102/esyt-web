import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Body from "./components/Body";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <Banner />
      <Body />
      <Footer />
    </div>
  );
}
