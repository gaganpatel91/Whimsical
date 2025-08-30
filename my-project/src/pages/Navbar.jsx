import React,{ useState } from "react";
import { Bars3Icon, XMarkIcon  } from "@heroicons/react/24/outline";
import {  motion } from "framer-motion";

const Navbarv = () =>{
    const [isOpen, setIsOpen] = useState(false);
    

    const menuItems = [
        "The Whimsical Way",
        "Product",
        "Solutions",
        "Resources",
        "Pricing",
    ];
return (
    <div className="w-[90%] max-w-7-xl mx-auto" >
    <motion.nav initial={{ y: -100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }} className=" fixed top-0 left-1/2 transform -translate-x-1/2 w-[90%] max-w-7xl backdrop-blur-lg bg-white/30 shadow-xl border border-white/40 rounded-2xl px-6 py-4 mx-auto mt-6  " >
      <div className="flex items-center justify-between " >


        <motion.div whileHover={{ scale: 1.15, rotate: 8 }} transition={{ type: "spring", stiffness: 200 }} className="flex items-center space-x-2 cursor-pointer" >
          <motion.div animate={{ rotate: [0, 360] }} transition={{duration: 6, repeat: Infinity, ease: "linear" }} className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-500 rounded-lg shadow-md" >
          </motion.div>
          <span className="font-extrabold text-2xl bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent" >
           Whimsical
          </span>
        </motion.div>

        <div className="hidden md:flex space-x-8 text-gray-800 font-medium" >
            {menuItems.map((item, index) =>(
                <motion.a key={item} href="#" whileHover={{ scale: 1.1, color: "#7e22ce", textShadow: "0px 0px 8px rgba(126,34,206,0.8)",}} transition={{ duration: 0.3 }} className="relative px-2 py-1 group" > {item}
                <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-pu to-pink-500 transition-all duration-all duration-500 group-hover:w-full rounded-full" ></span>

                </motion.a>
            ))}

        </div>

        <div className="hidden md:flex items-center space-x-4" >

         <motion.a whileHover={{scale: 1.1, backgroundColor: "#f3e8ff", boxShadow: "0px 0px 15px rgba(168,85,247,0.5)", color: "#7e22ce", }} whileTap={{ scale: 0.95 }} href="#" className="px-5 py-2 rounded-lg border border-purple-300 text-gray-800 font-semibold transition relative overflow-hidden" >
             Log in
         </motion.a>
 
         <motion.a whileHover={{ scale: 1.1, background: "linear-gradient(to right, #7e22ce, #ec4899", boxShadow: "0px 8px 30px rgba(236,72,153,0.6)", }} whileTap={{ scale: 0.95 }} href="#"
         className=" px-6 py-2 rounded-xl bg-gradient-to-r from-purple-700 to-pink-500 text-white font-bold shadow-md transition flex items-center "
         > Sign up 
           <motion.span className="ml-2" animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            🚀
           </motion.span>
         </motion.a>

        </div>

        <button onClick={() => setIsOpen(!isOpen)}
        className="md:hidden focus:outline-none"
        >
            {isOpen ? (
                <XMarkIcon  className = "h-8 w-8 text-purple-700" />
            ) : (
                <Bars3Icon className = "h-8 w-8 text-purple-700" />
            )}
        </button>

     </div>     
     
      {isOpen && (
        <motion.div initial={{opacity: 0, y: -15}} animate={{opacity: 1, y: 0}} transition={{duration: 0.4}}
        className="md:hidden mt-4 flex flex-col space-y-3 text-gray-800 font-medium"
        >
            {menuItems.map((item) => (
                <motion.a key={item} href="#" whileHover={{ scale: 1.05, color: "#7e22ce" }} className="px-4 py-2 rounded-md hover:bg-purple-50 transition" > 
                {item}
                </motion.a>
            ))}

         <div className="flex space-x-3 mt-4">
            <a href="#" className="w-1/2 text-center px-4 py-2 rounded-lg border border-purple-300 text-gray-800 font-medium hover:bg-purple-50 transition">
             Log in
            </a>
            <a href="#" className=" w-1/2 text-center px-4 py-2 rounded-lg bg-gradient-to-r from-purple-700 to-pink-500 text-white font-bold hover:scale-105 transition ">
                 Sign up 🚀
            </a>
         </div>

        </motion.div>
        )}

    </motion.nav>



    </div>
    
)

}
export default Navbarv;