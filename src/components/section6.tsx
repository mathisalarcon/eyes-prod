"use client";

import OpenStreetMap from "./open-street-map";
import { FaInstagram, FaPhone, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { motion } from "framer-motion";

export function Section6() {
	return (
		<div className="min-h-screen w-full relative mt-26 grid grid-cols-1 sm:grid-cols-2">
			{/* Left Image Section */}
			<div
				className="relative w-full h-[500px] sm:h-auto bg-cover bg-center bg-no-repeat"
				style={{ backgroundImage: "url('/img_s6.png')" }}
			></div>

			{/* Right Section */}
			<div className="flex flex-col items-center justify-center p-8 space-y-10">
				{/* Contact Card */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
					viewport={{ once: true }}
					className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 space-y-6"
					id="contact"
				>
					<motion.h2
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						transition={{ delay: 0.2, duration: 0.6 }}
						className="text-2xl font-semibold text-gray-800 text-center"
					>
						Contactez-nous
					</motion.h2>

					{/* Contact Infos */}
					<div className="space-y-4">
						{[
							{
								icon: (
									<FaInstagram className="text-pink-500 text-xl" />
								),
								bg: "bg-pink-100",
								text: "@eyesprodshop",
								link: "https://www.instagram.com/eyesprodshop",
								hover: "hover:text-pink-500",
							},
							{
								icon: (
									<FaPhone className="text-green-600 text-xl" />
								),
								bg: "bg-green-100",
								text: "01 39 04 00 41",
								link: "tel:0139040041",
								hover: "hover:text-green-600",
							},
							{
								icon: (
									<FaMapMarkerAlt className="text-red-500 text-xl" />
								),
								bg: "bg-red-100",
								text: "22 rue de Poissy, 78100\nSaint-Germain-en-Laye",
								link: null,
								hover: "",
							},
						].map((item, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, scale: 0.8 }}
								whileInView={{ opacity: 1, scale: 1 }}
								transition={{
									delay: 0.3 + i * 0.2,
									duration: 0.6,
								}}
								className="flex items-center space-x-4"
							>
								<div
									className={`flex items-center justify-center w-10 h-10 rounded-full ${item.bg}`}
								>
									{item.icon}
								</div>
								{item.link ? (
									<a
										href={item.link}
										target={
											item.link.startsWith("http")
												? "_blank"
												: undefined
										}
										rel="noopener noreferrer"
										className={`text-gray-700 transition ${item.hover}`}
									>
										{item.text}
									</a>
								) : (
									<span className="text-gray-700 whitespace-pre-line">
										{item.text}
									</span>
								)}
							</motion.div>
						))}
					</div>

					{/* Opening Hours */}
					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						transition={{ delay: 0.8, duration: 0.8 }}
						className="mt-6 border-t pt-4"
					>
						<div className="flex items-center space-x-3 mb-3">
							<div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-100">
								<FaClock className="text-yellow-600 text-lg" />
							</div>
							<h3 className="font-medium text-gray-800 text-lg">
								Horaires
							</h3>
						</div>
						<ul className="text-sm text-gray-600 space-y-1 ml-2">
							<li>Mardi – Samedi : 10h00 – 19h00</li>
						</ul>
					</motion.div>
				</motion.div>

				{/* Google Map */}
				<motion.div
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					transition={{ delay: 0.5, duration: 1 }}
					viewport={{ once: true }}
					className="w-full"
				>
					<OpenStreetMap />
				</motion.div>
			</div>
		</div>
	);
}
