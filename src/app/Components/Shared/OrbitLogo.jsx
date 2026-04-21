import Image from "next/image";

export default function OrbitLogo() {
    return (
        <div className="flex items-center gap-3"> 
            <Image
                src="/LoginImages/OrbitLogo.svg"
                width={32} 
                height={32}
                alt="Orbit Logo"
                className="object-contain"
            />
            <div className="flex flex-col leading-tight">
                <h3 className="text-xl font-bold bg-gradient-to-b from-[#14ADD6] to-[#384295] bg-clip-text text-transparent tracking-tight">
                    Orbit
                </h3>
                <p className="text-gray-500 text-[10px] uppercase font-semibold tracking-wider -mt-1">
                    ERP System
                </p>
            </div>
        </div>
    );
}