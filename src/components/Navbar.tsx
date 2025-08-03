import { Links, FooterLinks } from "@/utils/data"; 
import { motion } from "motion/react";

const perspective = {
    initial: {
        opacity: 0,
        rotateX: 90,
    },
    enter: (i : any) => ({
        opacity: 1,
        rotateX: 0,
        transition: {
            duration: 0.65,
            opacity: { duration: 0.35 },
            delay: 0.5 + (i * 0.1)
        }
    }),
    exit: {
        opacity: 0,
        transition: { duration: 0.5 }
    }
}

const slideIn = {
    initial: {
        opacity: 0,
        y: 20,
        trasition: { duration: 0.85 }
    },
    enter: (j : any) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.85,
            delay: 0.5 + (j * 0.2)
        }
    }),
    exit: {
        opacity: 0,
        transition: { duration: 0.5 }
    }
}

export default function Navbar() {
    return(
        <div className="h-full pt-24 px-10 pb-12 box-border flex flex-col justify-between">
            <div className="text-black decoration-0 text-5xl flex flex-col gap-2.5">
                {
                    Links.map( (link, i) => {
                        return (
                            <div 
                                key={i}
                                className="perspective-dramatic"
                            >
                                <motion.div 
                                    custom={i}
                                    variants={perspective}
                                    animate="enter"
                                    exit="exit"
                                    initial="initial"
                                >
                                    <a href={link.href}>{link.title}</a>
                                </motion.div>
                            </div>
                        )
                    })
                }
            </div>

            {/* <div className="flex flex-wrap">
                {
                    FooterLinks.map( (link, j) => {
                        return(
                            <motion.a
                                key={`f_${j}`}
                                href={link.href} 
                                variants={slideIn}
                                custom={j}
                                animate="enter"
                                exit="exit"
                                initial="inital"
                                className="w-1/2 text-black decoration-0"
                            >
                                {link.title}
                            </motion.a>
                        )
                    })
                }
            </div> */}
        </div>
    )
};
