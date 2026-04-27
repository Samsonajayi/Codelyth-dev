import Image from "next/image";



export  function Button({ children, onClick }) {
  return (
    <button onClick={onClick} className="bg-secondary text-primary hover:bg-secondary/80 active:text-primary/60 active:shadow-none shadow shadow-primary px-4 py-2 rounded-xl cursor-pointer">
      {children}
    </button>
  );
}