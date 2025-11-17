import Image from "next/image";
import Logo from "../../public/logo.png";
import Link from "next/link";

export const Navigation = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-3 mt-2 bg-black/40 backdrop-blur-lg border border-white/10 rounded-2xl">
      <Link href="/" className="flex items-center gap-2 group">
        <Image src={Logo} alt="Logo" width={50} height={50} className="object-contain" />
        <div className="flex flex-col leading-none">
          <span className="text-gray-100 font-teko text-[38px] tracking-tight">
            <span className="text-[#3EE777]">ABD</span>MASUD
          </span>
          <span className="text-gray-400 font-teko text-[18px] tracking-widest -mt-1">
            Software Engineer
          </span>
        </div>
      </Link>

      <div className="flex items-center gap-10">
        {["Home", "About", "Resume", "Skills", "Portfolio", "Contact"].map(
          (item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="relative text-gray-100 hover:text-[#3EE777] transition duration-200 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#3EE777] hover:after:w-full after:transition-all after:duration-300"
            >
              {item}
            </Link>
          )
        )}
      </div>

      <div>
        <Link href="/Abd_Masud_Resume.pdf" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-[#3EE777] text-black rounded-md hover:bg-[#36c66a] transition duration-200">
          Download Resume
        </Link>
      </div>
    </nav>
  );
};
