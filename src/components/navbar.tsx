"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
	return (
		<motion.nav
			initial={{ y: -50, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
			className="w-full p-4 grid grid-cols-3"
		>
			{/* Left */}
			<div></div>

			{/* Logo */}
			<motion.div
				initial={{ scale: 0.8, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ delay: 0.2, duration: 0.6 }}
				className="w-full col-span-3 sm:col-span-1"
			>
				<img
					src="/logo_rouge.png"
					alt="Eye's Prod"
					className="w-28 mx-auto"
				/>
			</motion.div>

			{/* Right links */}
			<motion.div
				initial={{ opacity: 0, x: 20 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ delay: 0.6, duration: 0.5 }}
				className="w-full items-center justify-end gap-4 hidden sm:flex"
			>
				<Link href="#contact" className="hover:text-red-500 transition">
					Contact
				</Link>
			</motion.div>
		</motion.nav>
	);
}
