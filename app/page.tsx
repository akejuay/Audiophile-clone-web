import NavBar from "@/components/NavBar";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const thumbnails = [
  {
    id: "1",
    image: "./images/category-headphones/desktop/image-headphones.png",
    alt: "Headphone",
  },
  {
    id: "2",
    image: "./images/category-headphones/desktop/image-speakers.png",
    alt: "Speaker",
  },
  {
    id: "3",
    image: "./images/category-headphones/desktop/image-earphones.png",
    alt: "Earphones",
  },
];

export default function page() {
  return (
    <>
      <div className="bg-[#191919]">
        <NavBar />
        <hr className="text-gray-500 max-w-6xl mx-auto" />

        <div className="my-10 max-w-6xl mx-auto hero h-screen">
          <div className="w-1/2 flex-col flex  justify-center items-start h-screen">
            <p className="uppercase tracking-[0.6rem] text-gray-400/80 text-lg font-bold mb-6">
              new product
            </p>
            <h2 className="uppercase text-7xl font-medium text-white leading-16 mb-10">
              XX99 Mark II Headphones
            </h2>
            <p className="text-gray-400 text-lg w-[65%] leading-8 mb-8">
              Experience natural, lifelike audio and exceptional build quality
              made for the passionate music enthusiast.
            </p>
            <button className="bg-[#d87d4a] py-4 px-10 text-white uppercase font-bold hover:bg-orange-300 text-sm transition-all duration-300 cursor-pointer">
              see product
            </button>
          </div>
        </div>
      </div>

      <section className="py-36 max-w-6xl mx-auto">
        <Link href="/" className="grid grid-cols-3 gap-8">
          {thumbnails.map((items) => (
            <div
              key={items.id}
              className="bg-gray-200/60 rounded-xl flex flex-col justify-center items-center pb-8"
            >
              <img src={items.image} alt={items.alt} className="h-44 -mt-16" />
              <h4 className="text-xl tracking-[0.3rem] uppercase mb-4 font-medium">
                {items.alt}
              </h4>
              <button className="flex items-center uppercase font-medium text-gray-500">
                Shop <ArrowRightIcon className="text-amber-500 h-4" />
              </button>
            </div>
          ))}
        </Link>
      </section>
    </>
  );
}
