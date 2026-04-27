import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <section id="Header" className="m-auto">
      <main className="border-b border-transparent shadow-xl shadow-primary/7 fixed top-0 left-0 right-0 z-10 bg-background" >
           <div className="flex p-3">

            <span className="xl:pl-50 md:pl-20 max-md:pl-3 pl-10">
                <img src="/Logo.png" alt="Logo" className="w-30"/>
            </span>
            <span className=" text-2xl  m-auto text-secondary max-md:hidden">
              <Link href="/" className="p-5 lg:p-10 hover:underline">Home</Link>
              <Link href="/" className="p-5 lg:p-10 hover:underline">Develop</Link>
              <Link href="/" className="p-5 lg:p-10 hover:underline">Contact</Link>
              <Link href="/" className="p-5 lg:p-10 hover:underline">About</Link>
            </span>
            <span className=" text-2xl ml-[60%]  text-secondary md:hidden">
              <p className="pt-5 cursor-pointer">More</p>
            </span>
           </div>
      </main>
    </section>
  );
}
