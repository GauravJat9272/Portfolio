import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary"> Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">
                            Passionate Web Developer & DSA-Driven Problem Solver
                        </h3>

                        <p className="text-muted-foreground">
                            I am a passionate <span className="font-semibold">MERN Stack Developer </span>
                            and an <span className="font-semibold">MCA student</span>, dedicated to building <span className="font-semibold">responsive, scalable, and user-friendly web applications</span>.
                            Alongside web development, I have solved <span className="font-semibold">500+ DSA problems </span>
                            across multiple platforms, which strengthens my ability
                            to <span className="font-semibold">analyze and solve complex challenges efficiently</span>.
                            My focus lies in blending <span className="font-semibold">problem-solving skills with modern technologies </span>
                            to create digital solutions that are both <span className="font-semibold">impactful and innovative</span>.
                        </p>


                        <p className="text-muted-foreground">
                            I'm passionate about creating elegant solutions to complex
                            problems, and I'm constantly learning new technologies and
                            techniques to stay at the forefront of the ever-evolving web
                            landscape.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                {" "}
                                Get In Touch
                            </a>

                            <a
                                href="https://drive.google.com/file/d/1y_q8Ls9qV8fvrkNGFcRQImjdZULOEZke/view?usp=drivesdk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                            >
                                Download CV
                            </a>

                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Web Development</h4>
                                    <p className="text-muted-foreground">
                                        Creating responsive websites and web applications with
                                        modern frameworks.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Problem Solver</h4>
                                    <p className="text-muted-foreground">
                                        Proficient in <span className="font-semibold">Data Structures & Algorithms</span>,
                                        with hands-on experience in solving <span className="font-semibold">500+ coding problems</span>.
                                        Focused on writing <span className="font-semibold">optimized, efficient, and scalable solutions</span>
                                        to tackle real-world challenges.
                                    </p>
                                </div>

                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>

                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Project Management</h4>
                                    <p className="text-muted-foreground">
                                        Leading projects from conception to completion with agile
                                        methodologies.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};