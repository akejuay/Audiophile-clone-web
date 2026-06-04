import Image from "next/image";
import logo from "@/public/images/logo.svg";
import cart from "@/public/images/shared/desktop/icon-cart.svg";
import Link from "next/link";

const navBar = [
  {
    link: "/",
    name: "Home",
  },
  {
    link: "/headphones",
    name: "Headphones",
  },
  {
    link: "/speakers",
    name: "Speakers",
  },
  {
    link: "/earphones",
    name: "earphones",
  },
];

export default function NavBar() {
  return (
    <nav className="flex justify-between items-center py-10 max-w-6xl mx-auto">
      <div>
        <Image src={logo} alt="audiophile" className="" />
      </div>
      <div className="flex gap-16 items-center">
        {navBar.map((items) => (
          <ul key={items.link} className="">
            <Link href={items.link}>
              <li
                className={`text-white font-bold text-sm uppercase hover:text-amber-500 transition-all duration-500`}
              >
                {items.name}
              </li>
            </Link>
          </ul>
        ))}
      </div>
      <div>
        <Image src={cart} alt="Empty Cart" />
      </div>
    </nav>
  );
}
