import Image from "next/image";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Headline } from "@/components/headline";

export default function Home() {
  return (
    <div >
      <main className="p-0px m-0px w-100%">
        <div>
          <Header></Header>
        </div>
        <div>
          <Headline></Headline>
        </div>
        <div>
          <Footer></Footer>
        </div>
      </main>
    </div>
  );
}
