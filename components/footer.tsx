import Link from "next/link";
import Image from "next/image";








export function Footer() {
  return (
    <section  id="footer"  className="bg-secondary/40 p-10">
    <div >
      <main>
        <div className="grid max-md:grid-cols-2 md:grid-cols-4 gap-4 pt-20 text-xl">
           <a href="/">
           <img src="/logo.png" 
           alt="Logo"
           className="w-40 h-25 mt-15"  />
           </a>

          <div>
            <p className="font-semibold p-2">.....</p>
            <p className="p-2"><Link href="">home</Link></p>
            <p className="p-2"><Link href="">Develop</Link></p>
            <p className="p-2"><Link href="">Contact Us</Link></p>
            <p className="p-2"><Link href="">About</Link></p>
           </div>

           <div>
            <p className="font-semibold p-2">reach Out</p>
            <p className="p-2"><Link href="">codelyth-official</Link></p>
            <p className="p-2"><Link href=""> codelyth</Link></p>
            <p className="p-2"><Link href="">+234 812 345 678</Link></p>
            <p className="p-2"><Link href=""> codelyth</Link></p>
           </div>

          <div>
            <p className="font-semibold p-2">Location</p>
            <p className="p-2">No.50 Odani Road, <br />Elelenwo, <br />Port-Harcourt, <br />River State, <br />Nigeria.
            </p>
           </div>

            
           </div>

           <p className="text-center pt-15">copyright © 2025 codelyth. All rights reserved.</p>
      </main>
    </div>
    </section>
  );
}
