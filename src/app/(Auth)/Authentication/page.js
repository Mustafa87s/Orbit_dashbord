import OrbitLogo from "@/app/Components/Shared/OrbitLogo";
import OtpInput from "@/app/Components/Login/OTP_Boxs";
import Image from "next/image";

export default function Authentication() {
    return (
        <div className="flex min-h-screen bg-white">
            <main className="w-full lg:w-1/2 flex flex-col p-8 lg:p-16">
                <div className="flex justify-between items-center max-w-md w-full mx-auto my-auto">
                    <OrbitLogo />
                </div>
                <div className="max-w-md w-full mx-auto my-auto">
                    <div className="mb-10">
                        <p className="text-gray-400 text-sm mb-1">2FA</p>
                        <h2 className="text-3xl font-bold text-gray-800">Please enter the 2FA code sent to your mail.</h2>
                    </div>

                    <form>
                        <OtpInput/>
                    </form>
                </div>
            </main>
            <div className="hidden lg:block lg:w-1/2 relative">
                <Image
                    src="/LoginImages/Depositphotos_412884830_L 2.svg"
                    fill
                    alt="using phone"
                    className="object-cover"
                    priority
                />
            </div>
        </div>
    )
}