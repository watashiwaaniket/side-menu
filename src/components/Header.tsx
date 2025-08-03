'use client';
import { useState } from "react";
import Button from "./Button";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./Navbar";

const variants = {
    open: {
        width: 480,
        height: 650,
        top: "-25px",
        right: "-25px",
        transition: {duration: 0.6}
    },
    closed: {
        width: 96,
        height: 40,
        top: "0px",
        right: "0px",
        transition: {duration: 0.6, delay: 0.35}
    }
}

export default function Header() {
    const [isActive, setIsActive] = useState(false);
    return(
        <div className="fixed right-12 top-12">
            <motion.div 
                className="w-[480px] h-[650px] bg-lime-300 rounded-3xl relative"
                variants={variants}
                animate={isActive ? "open" : "closed"}
                initial="closed"
            >
                <AnimatePresence>
                    {isActive && <Navbar />}
                </AnimatePresence>
            </motion.div>
            <Button isActive={isActive} setIsActive={setIsActive}/>
        </div>
    )
};
