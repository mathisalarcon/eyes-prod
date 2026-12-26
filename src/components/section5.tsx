"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Section5() {
	return (
		<div className="w-full relative mt-26 px-4 sm:px-16 md:px-26">
			{/* Title */}
			<motion.h1
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, ease: "easeOut" }}
				viewport={{ once: true }}
				className="text-2xl sm:text-4xl md:text-5xl font-bold text-center"
			>
				EYES PROD <span className="title-outline">vintage</span>
			</motion.h1>

			{/* Description */}
			<motion.p
				initial={{ opacity: 0, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.9, ease: "easeOut" }}
				viewport={{ once: true }}
				className="text-left text-outline text-sm sm:text-lg md:text-2xl lg:text-3xl mt-6 sm:mt-8 w-full sm:w-[90%] md:w-[80%] mx-auto bb:text-center"
			>
				À l’étage de la boutique se cache un univers à part : une
				collection 100% vintage, composée de montures originales jamais
				portées, soigneusement chinées au fil des années. Chaque pièce
				est unique, sélectionnée avec exigence parmi les plus belles
				créations d’époque, issues d’une collection personnelle rare et
				précieuse. cet espace est un véritable hommage au design
				lunetier, un aperçu d’une collection infinie où le temps semble
				suspendu. Un lieu pour les amateurs de caractère, de singularité
				et d’authenticité.
			</motion.p>

			{/* Mobile & Tablet Layout */}
			<div className="flex flex-col items-center gap-6 sm:gap-10 md:hidden my-20 mb-[750px] relative">
				<motion.div
					initial={{ opacity: 0, scale: 0.8, x: -40 }}
					whileInView={{ opacity: 1, scale: 1, x: 0 }}
					transition={{ duration: 0.8, delay: 0.1 }}
					viewport={{ once: true }}
					className="w-[250px] h-[300px] rounded-full overflow-hidden flex items-center justify-center absolute -mr-24"
				>
					<Image
						src="/img_s5_3.png"
						alt="This is S5_3"
						width={200}
						height={200}
						className="w-full h-full object-cover rounded-full"
					/>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, scale: 0.8, y: 40 }}
					whileInView={{ opacity: 1, scale: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
					viewport={{ once: true }}
					className="w-[300px] h-[220px] rounded-full overflow-hidden flex items-center justify-center mt-66 absolute z-10 mr-20"
				>
					<Image
						src="/img_s5_2.png"
						alt="This is s5_2"
						width={200}
						height={200}
						className="w-full h-full object-cover rounded-full"
					/>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, scale: 0.8, x: 40 }}
					whileInView={{ opacity: 1, scale: 1, x: 0 }}
					transition={{ duration: 0.8, delay: 0.3 }}
					viewport={{ once: true }}
					className="w-[250px] h-[250px] rounded-full overflow-hidden flex items-center justify-center mt-[450px] ml-28 absolute z-20"
				>
					<Image
						src="/img_s5_1.png"
						alt="This is s5_1"
						width={200}
						height={200}
						className="w-full h-full object-cover rounded-full"
					/>
				</motion.div>
			</div>

			{/* Large Screen Layout */}
			<div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
				{[
					{
						src: "/img_s5_1.png",
						cls: "rounded-[50px] sm:rounded-[80px] md:rounded-[110px] w-full aspect-square",
					},
					{
						src: "/img_s5_2.png",
						cls: "rounded-[50px] sm:rounded-[80px] md:rounded-[100px] w-full h-[300px] sm:h-[380px] md:h-[450px] mt-6 sm:mt-8 md:mt-12 aspect-square object-cover",
					},
					{
						src: "/img_s5_3.png",
						cls: "rounded-[50px] sm:rounded-[80px] md:rounded-[100px] w-full aspect-square",
					},
				].map((img, i) => (
					<motion.div
						key={i}
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.9, delay: i * 0.2 }}
						viewport={{ once: true }}
					>
						<Image
							src={img.src}
							alt={`Image S5_${i + 1}`}
							width={200}
							height={200}
							quality={100}
							className={img.cls}
						/>
					</motion.div>
				))}
			</div>
		</div>
	);
}
