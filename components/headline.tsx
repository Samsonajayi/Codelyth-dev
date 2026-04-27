import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Headline() {
  return (
    <section id="headline " className="text-white text-2xl m-0 p-0 ">
    <div >
      <main className=" pb-30" >
              <video
        autoPlay
        muted
        loop
        playsInline
        className="top-0 left-0 object-cover -z-10 w-full max-lg:h-200 h-full relative">
        <source src="172170-846731303.mp4" type="video/mp4" /> 
      </video>

            <span className=" absolute top-60 left-0  h-full flex flex-col justify-center w-300 p-5 max-lg:top-0 max-lg:w-full ">
            <h1 className="text-5xl font-bold pb-15 ">Welcome To Codelyth</h1>
            <p className="mb-15 text-2xl  ">
                At codelyth, we believe every great achievement begins with a dream. 
                Our mission is to transform those dream into reality through innovative technology and purposeful solutions.
                We are dedicated to empowering individuals and businesses to reach their full potential by providing cutting-edge tools, resources, and support.
                Join us on this journey as we turn dreams into reality, one code at a time.
            </p>
           <div><Button><p className="w-80 ">Get Started</p></Button></div>
            </span>
      </main>
    </div>
    </section>
  );
}
