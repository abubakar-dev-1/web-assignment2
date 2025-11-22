import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Header Section */}
      <header className="relative h-[95vh] bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url('/img/header-image.jpg')] bg-cover bg-center bg-no-repeat">
        <Navbar variant="transparent" />

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center bg-[linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.2))] p-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider text-[#f4f4f4] uppercase mb-2">
            travel the world
          </h1>
          <p className="text-base tracking-wider text-[#f4f4f4] uppercase mb-4">
            travel the world, experience the greateness, it&apos;s the best gift given by nature
          </p>
          <Link
            href="#"
            className="inline-block px-6 py-2 font-medium uppercase bg-white rounded-full text-[#e63946] text-xl hover:bg-gray-200 transition"
          >
            Explore Places
          </Link>
        </div>
      </header>

      {/* Showcase Section */}
      <section className="bg-[#ddd] py-20 md:py-40">
        <div className="max-w-[1200px] w-[90%] mx-auto">
          {/* Row 1 */}
          <div className="h-auto md:h-[350px] bg-white shadow-[0px_0px_20px_0px_rgba(0,0,0,0.315)] mb-20 md:mb-40 flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 h-[250px] md:h-full">
              <Image
                src="/img/showcase-photo3.jpg"
                alt="Deganvy UK"
                width={600}
                height={350}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 p-6 md:p-12 text-center md:text-left">
              <h2 className="text-3xl font-medium tracking-wider text-[#333] mb-2">DEGANVY, U.K</h2>
              <p className="text-base tracking-wider text-[#555] mb-4">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit incidunt nulla a corporis eveniet pariatur maiores, id quis, totam dolore praesentium facere consequatur rem, fuga minus! Rerum, dolorem praesentium. Nemo?
              </p>
              <Link
                href="/about"
                className="inline-block px-6 py-2 border-2 border-[#e63946] rounded-full text-[#e63946] bg-white hover:bg-[#fcf3f2] transition uppercase font-medium"
              >
                More
              </Link>
            </div>
          </div>

          {/* Row 2 */}
          <div className="h-auto md:h-[350px] bg-white shadow-[0px_0px_20px_0px_rgba(0,0,0,0.315)] flex flex-col md:flex-row-reverse">
            <div className="w-full md:w-1/2 h-[250px] md:h-full">
              <Image
                src="/img/showcase-photo1.jpg"
                alt="Desert Egypt"
                width={600}
                height={350}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 p-6 md:p-12 text-center md:text-left">
              <h2 className="text-3xl font-medium tracking-wider text-[#333] mb-2">DESERT, EGYPT</h2>
              <p className="text-base tracking-wider text-[#555] mb-4">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Maiores, amet ratione, quas laborum porro, explicabo vero ipsum laudantium nesciunt eos illum pariatur obcaecati fugiat asperiores nulla adipisci. Porro, atque itaque.
              </p>
              <Link
                href="/about"
                className="inline-block px-6 py-2 border-2 border-[#e63946] rounded-full text-[#e63946] bg-white hover:bg-[#fcf3f2] transition uppercase font-medium"
              >
                More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-40">
        <div className="max-w-[1200px] w-[90%] mx-auto">
          <div className="shadow-[5px_5px_10px_rgba(102,102,102,0.521)] flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 p-8 text-center bg-[#263238] text-white">
              <i className="fas fa-route text-3xl text-[#e63946] mb-4"></i>
              <h2 className="text-2xl font-medium tracking-wider mb-2">Adventure</h2>
              <p className="text-base tracking-wider">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus, quia. Corporis dolores ipsa a veniam molestias beatae, fuga ex laboriosam.
              </p>
            </div>
            <div className="w-full md:w-1/3 p-8 text-center bg-gradient-to-r from-[#d64c7f] to-[#ee4758] text-white mt-14 md:mt-0">
              <i className="fas fa-strikethrough text-3xl mb-4"></i>
              <h2 className="text-2xl font-medium tracking-wider mb-2">Less Price</h2>
              <p className="text-base tracking-wider">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus, quia. Corporis dolores ipsa a veniam molestias beatae, fuga ex laboriosam.
              </p>
            </div>
            <div className="w-full md:w-1/3 p-8 text-center bg-[#263238] text-white mt-14 md:mt-0">
              <i className="fas fa-user-check text-3xl text-[#e63946] mb-4"></i>
              <h2 className="text-2xl font-medium tracking-wider mb-2">Experice</h2>
              <p className="text-base tracking-wider">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus, quia. Corporis dolores ipsa a veniam molestias beatae, fuga ex laboriosam.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
