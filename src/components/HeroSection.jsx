import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center px-4"
        >
            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        <span className="opacity-0 animate-fade-in"> Hi, I'm</span>
                        <span className="text-primary opacity-0 animate-fade-in-delay-1">
                            {" "}
                            Gaurav Jat
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                        I am a dedicated <span className="font-semibold">MERN Stack Developer</span> who loves building
                        <span className="font-semibold"> dynamic, scalable, and impactful web applications</span>.
                        Alongside web development, I am deeply passionate about <span className="font-semibold">Data Structures & Algorithms</span>, which sharpen my ability
                        to <span className="font-semibold">solve complex problems efficiently</span>.
                        My journey revolves around <span className="font-semibold">creating elegant digital solutions </span>
                        while constantly <span className="font-semibold">pushing boundaries in coding and innovation</span>.
                    </p>




                    <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                        <a href="#projects" className="cosmic-button">
                            View My Work
                        </a>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
                <ArrowDown className="h-5 w-5 text-primary" />
            </div>
        </section>
    );
};