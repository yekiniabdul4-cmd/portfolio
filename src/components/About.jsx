import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-2xl overflow-hidden bg-muted relative group">
                            {/* 
                              TODO: Replace 'profile.jpg' with your actual image file in src/assets/ 
                              and uncomment the import below if you move it there.
                              For now, we use a placeholder that you can replace.
                           */}
                            <img
                                src="/picture.jpg"
                                alt="Hamido Teck"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop";
                                }}
                            />

                            {/* Overlay gradient for better text contrast if needed, or just aesthetic */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full -z-10 blur-3xl"></div>
                        <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-500/10 rounded-full -z-10 blur-3xl"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <h3 className="text-2xl font-semibold mb-6">
                            Passionate about creating intuitive and dynamic user experiences.
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            I am a dedicated web developer with a strong foundation in modern web technologies.
                            My journey in tech has been driven by a curiosity to understand how things work and a desire to build solutions that make a difference.
                        </p>
                        <p className="text-muted-foreground mb-8 leading-relaxed">
                            I specialize in building responsive, accessible, and performant web applications using React, Tailwind CSS, and various backend technologies.
                            When I'm not coding, you can find me exploring new tech trends, contributing to open source, or enjoying a good cup of coffee.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-background rounded-lg border shadow-sm">
                                <h4 className="font-bold text-xl text-primary mb-1">3+</h4>
                                <p className="text-sm text-muted-foreground">Years Experience</p>
                            </div>
                            <div className="p-4 bg-background rounded-lg border shadow-sm">
                                <h4 className="font-bold text-xl text-primary mb-1">20+</h4>
                                <p className="text-sm text-muted-foreground">Projects Completed</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
