import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <>
      <Navbar variant="dark" />

      <section className="py-20">
        <div className="max-w-[1200px] w-[90%] mx-auto">
          <h2 className="text-4xl font-medium tracking-wider text-[#333] mb-2 border-b-4 border-[#e63946] pb-2">
            About Us
          </h2>
          <p className="text-base tracking-wider text-[#555] mb-8">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam pariatur, eum veritatis minima tempore laborum ad aspernatur quod itaque. Nostrum.
          </p>

          {/* About Wrapper */}
          <div className="text-center mt-8 flex flex-col md:flex-row">
            <div className="w-full md:w-1/2">
              <ul>
                <li className="text-base tracking-wider mb-2 before:content-['✓'] before:text-[#e63946] before:font-bold before:pr-4">
                  Lorem ipsum dolor sit.
                </li>
                <li className="text-base tracking-wider mb-2 before:content-['✓'] before:text-[#e63946] before:font-bold before:pr-4">
                  Lorem ipsum dolor sit.
                </li>
                <li className="text-base tracking-wider mb-2 before:content-['✓'] before:text-[#e63946] before:font-bold before:pr-4">
                  Lorem ipsum dolor sit.
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2">
              <ul>
                <li className="text-base tracking-wider mb-2 before:content-['✓'] before:text-[#e63946] before:font-bold before:pr-4">
                  Lorem ipsum dolor sit.
                </li>
                <li className="text-base tracking-wider mb-2 before:content-['✓'] before:text-[#e63946] before:font-bold before:pr-4">
                  Lorem ipsum dolor sit.
                </li>
                <li className="text-base tracking-wider mb-2 before:content-['✓'] before:text-[#e63946] before:font-bold before:pr-4">
                  Lorem ipsum dolor sit.
                </li>
              </ul>
            </div>
          </div>

          {/* Counts Section */}
          <div className="mt-12 flex flex-wrap">
            <div className="w-1/2 md:w-1/4 text-center mb-8">
              <span className="text-4xl font-bold text-[#e63946]">2500</span>
              <p className="font-bold text-[#555] text-lg">Travelled</p>
            </div>
            <div className="w-1/2 md:w-1/4 text-center mb-8">
              <span className="text-4xl font-bold text-[#e63946]">500</span>
              <p className="font-bold text-[#555] text-lg">Places</p>
            </div>
            <div className="w-1/2 md:w-1/4 text-center mb-8">
              <span className="text-4xl font-bold text-[#e63946]">400</span>
              <p className="font-bold text-[#555] text-lg">Guide</p>
            </div>
            <div className="w-1/2 md:w-1/4 text-center mb-8">
              <span className="text-4xl font-bold text-[#e63946]">20</span>
              <p className="font-bold text-[#555] text-lg">Sport</p>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="bg-gradient-to-r from-[#d64c7f] to-[#ee4758] text-[#f4f4f4] p-4 shadow-[5px_5px_10px_#00000057] mt-12 flex flex-col md:flex-row items-center">
            <div className="w-full md:w-[60%] text-center md:text-left">
              <p className="font-bold text-xl md:text-2xl mt-4">
                What are you waiting for, reach us right now.
              </p>
            </div>
            <div className="w-full md:w-[40%] text-center md:text-right mt-4 md:mt-0">
              <Link
                href="/contact"
                className="inline-block font-bold text-2xl md:text-3xl uppercase border-4 border-white px-8 py-2 tracking-wider text-[#f4f4f4] hover:bg-white/10 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
