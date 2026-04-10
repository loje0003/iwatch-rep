import Image from "next/image";
import Heading from "./components/Heading";
import Button from "./components/Button";
import { FaApple } from "react-icons/fa";
import Nav from "./components/Nav";
import Icons from "./components/Icons";
import BottonTexst from "./components/BottomTexst";
import Dots from "./components/Dots";

export default function Home() {
  return (
    <div>
      <div className="menu">
        <FaApple size={30} className="apple-icon" />
        <Nav />
        <Icons />
      </div>
      <div className="grid_1-1">
        <div className="texts">
          <Heading />
          <Button />
          <BottonTexst />
        </div>
        <Dots />
      </div>
    </div>
  );
}
