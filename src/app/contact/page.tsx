import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar variant="dark" />

      <section className="py-20 bg-[#f7f7f7]">
        <div className="max-w-[1200px] w-[90%] mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Company Address */}
            <div className="w-full md:w-[49%] bg-white p-4 mb-8 md:mb-0">
              <div className="mb-12">
                <i className="fas fa-map-marker-alt text-4xl text-[#e63946] inline-block mr-4"></i>
                <h2 className="text-[#555] text-2xl uppercase inline-block font-medium tracking-wider">Location</h2>
                <p className="text-base tracking-wider">#2661 Janakpuri Colony, city name, town name</p>
              </div>
              <div className="mb-12">
                <i className="far fa-envelope text-4xl text-[#e63946] inline-block mr-4"></i>
                <h2 className="text-[#555] text-2xl uppercase inline-block font-medium tracking-wider">Email</h2>
                <p className="text-base tracking-wider">harshitvashisth@mycompany.com</p>
              </div>
              <div className="mb-12">
                <i className="fas fa-phone-square-alt text-4xl text-[#e63946] inline-block mr-4"></i>
                <h2 className="text-[#555] text-2xl uppercase inline-block font-medium tracking-wider">Call</h2>
                <p className="text-base tracking-wider">+910101010101</p>
              </div>
              <Image
                src="/img/company-img.jpg"
                alt="Company Image"
                width={500}
                height={400}
                className="max-w-[90%] min-h-[400px] object-cover object-right"
              />
            </div>

            {/* Contact Form */}
            <div className="w-full md:w-[49%] bg-white p-4">
              <h1 className="text-4xl font-medium tracking-wider text-[#333] border-b-4 border-[#ee4758] pb-2 mb-4">
                Contact Us
              </h1>
              <p className="text-[#555] text-base tracking-wider mb-6">
                Let us know your questions, suggestions and concerns by filling out the contact form below.
              </p>
              <form>
                <div className="mb-5">
                  <label htmlFor="username" className="block text-base after:content-['*'] after:text-[#e63946] after:ml-1">
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    required
                    className="w-full p-2 border border-gray-300 focus:outline-none focus:border-[#e63946]"
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="email" className="block text-base after:content-['*'] after:text-[#e63946] after:ml-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full p-2 border border-gray-300 focus:outline-none focus:border-[#e63946]"
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="phone" className="block text-base after:content-['*'] after:text-[#e63946] after:ml-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    id="phone"
                    required
                    className="w-full p-2 border border-gray-300 focus:outline-none focus:border-[#e63946]"
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="message" className="block text-base after:content-['*'] after:text-[#e63946] after:ml-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    className="w-full h-[250px] p-4 border border-gray-300 focus:outline-none focus:border-[#e63946]"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="block mx-auto px-12 py-2 text-lg uppercase bg-[#e63946] text-white border-none cursor-pointer hover:bg-[#d62839] transition"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
