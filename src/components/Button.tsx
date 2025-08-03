import { Dispatch, SetStateAction } from "react";
import { motion } from "motion/react";

export interface ButtonProp{
    isActive : boolean;
    setIsActive : Dispatch<SetStateAction<boolean>>;
}

export default function Button({isActive, setIsActive} : ButtonProp) {
    const element = 'h-full w-full flex justify-center items-center'
    return(
        <div onClick={() => {setIsActive(!isActive)}} className="h-10 w-24 rounded-3xl cursor-pointer absolute top-0 right-0 overflow-hidden">
            <motion.div 
                className="relative h-full"
                animate={{top: isActive ? "-100%" : "0"}}
                transition={{duration: 0.5, ease: [0.76, 0, 0.24, 1]}}
            >
                <div className={`${element} bg-lime-300`}>
                    <p>MENU</p>
                </div>
                <div className={`${element} absolute top-full bg-black text-white`}>
                    <p>CLOSE</p>
                </div>
            </motion.div>
        </div>
    )
};
