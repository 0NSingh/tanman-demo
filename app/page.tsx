import { saveUser } from "@/api/register-form";
import RegisterForm from "./_components/register-form";
import Wallpaper from "./_components/wallpaper";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-end">
      <Wallpaper/>
      <div className="z-10 mr-8 md:mr-16 lg:mr-24 p-8 rounded-2xl bg-white/20 backdrop-blur-lg border border-white/30 shadow-2xl w-1/3">
        <RegisterForm submit={saveUser}/>
      </div>
    </main>
  );
}
