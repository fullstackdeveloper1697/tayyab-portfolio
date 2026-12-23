import { ActiveProjectProvider } from "@/components/ActiveProject";
import Sidebar from "@/components/Sidebar";
import SideNav, { Clock, MobileHeader } from "@/components/SideNav";
import Hero from "@/components/sections/Hero";
import { About, Experience } from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import TechStack from "@/components/sections/TechStack";
import Highlights from "@/components/sections/Highlights";
import { Contact, Footer } from "@/components/sections/Contact";

/**
 * Layout mirrors the reference grid:
 * .container (1176px, 16px gutters) → .row → .col-lg-7.col-xl-8.ms-auto → .wrap-container (max 708px, 1200–1599px)
 */
export default function Home() {
  return (
    <ActiveProjectProvider>
      <MobileHeader />
      <Clock />
      <Sidebar />
      <SideNav />
      <main className="relative">
        <div className="relative mx-auto w-[1176px] max-w-full px-4">
          <div className="-mx-4 flex">
            <div className="ml-auto w-full px-4 lg:w-7/12 xl:w-8/12">
              <div className="ml-auto w-full lg:pr-11 xl:max-w-[708px] xl:pr-0 3xl:max-w-none">
                <Hero />
                <About />
                <Experience />
                <Work />
                <Services />
                <TechStack />
                <Highlights />
                <Contact />
                <Footer />
              </div>
            </div>
          </div>
        </div>
      </main>
    </ActiveProjectProvider>
  );
}
