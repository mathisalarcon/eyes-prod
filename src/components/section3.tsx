"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Section3() {
	return (
		<div className="w-full relative mt-8 md:mt-0">
			{/* Background Vector */}
			<div className="absolute left-0 -top-[1250px] ml-[350px] -z-10 hidden md:block">
				<Image
					src={"/Vector5.png"}
					alt="Background Section 3"
					height={900}
					width={900}
					quality={100}
					className="w-[1600px] h-[1220px] xxlll:-mt-16 xxlll:w-[1400px]"
				/>
			</div>

			{/* Title + Address */}
			<div className="flex flex-col items-center justify-center md:justify-start gap-16 py-5 w-full md:w-1/2">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
					viewport={{ once: true }}
					className="flex flex-col items-center justify-center gap-4 w-full mx-auto relative -mt-4 xlll:-mt-10 xxlll:-mt-20"
				>
					<h2 className="text-2xl md:text-5xl font-semibold text-center">
						Bienvenue chez Eyes Prod
					</h2>
					<p className="text-outline text-2xl md:text-3xl text-center w-[80%] md:w-full">
						Là où votre regard prend tout son sens.
					</p>
					<p className="text-2xl font-semibold text-center hidden md:flex">
						22 Rue de Poissy, 78100 Saint-Germain-en-Laye
					</p>
				</motion.div>

				{/* Decorative Line */}
				<motion.div
					initial={{ opacity: 1, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 1, ease: "easeOut" }}
					viewport={{ once: true }}
					className="absolute mt-30 hidden xl:block"
				>
					<Image
						src={"/section3line2.svg"}
						alt="line"
						width={1104}
						height={680}
						quality={100}
						className="h-[690px] w-[1104px] ml-68 xlll:-mt-16 xxlll:-mt-16"
					/>
				</motion.div>

				{/* Main Boss Image */}
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					whileInView={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1, ease: "easeOut" }}
					viewport={{ once: true }}
					className="flex items-center justify-center gap-8 2xl:w-[700px] 2xl:h-[400px] xl:w-[500px] xl:h-[300px] -mt-10 p-2 md:mt-[115px] md:ml-8"
				>
					<Image
						src="/img_s3.png"
						alt="Boss de Eye's Prod"
						width={700}
						height={400}
						quality={100}
						className="w-[300px] sm:w-[350px] md:w-[714px] rounded-[80px] sm:rounded-[90px] 2xl:rounded-[173px] img-shadow xlll:-mt-24"
					/>
				</motion.div>
			</div>

			{/* Address for mobile only */}
			<div className="flex justify-center">
				<p className="text-[14px] sm:text-lg md:text-xl font-semibold text-center flex xl:hidden bg-background z-40">
					Retrouvez-nous <br />
					22 Rue de Poissy, 78100 Saint-Germain-en-Laye
				</p>
			</div>

			{/* Illustration Face */}
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				whileInView={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
				viewport={{ once: true }}
				className="relative flex justify-center mt-15 mr-2 md:mt-4 md:absolute md:top-0 
                   2xl:w-[990px] 2xl:h-[990px] xl:w-[710px] xl:h-[690px] 
                   md:mr-4 right-0 z-50 xxlll:-mt-32"
			>
				<Image
					src="/illustraction.png"
					alt="Face 3"
					height={990}
					width={990}
					className="sm:w-[80%] xl:w-full"
				/>
			</motion.div>

			{/* Mobile Vector */}
			<div className="absolute md:hidden -mt-[450px] bb:-mt-[700px] sm:-mt-[700px] ml-30 bb:ml-[350px] sm:ml-[500px] xl:ml-52 block z-0">
				<Image
					src="/Vector15.png"
					alt="Face 3"
					width={500}
					height={500}
					className="w-[300px] h-[550px] bb:h-[800px] sm:h-[750px] xl:w-[480px] xl:h-[1100px] sm:w-2/3 md:w-full"
				/>
			</div>

			{/* Extra Vector */}
			<motion.div
				initial={{ opacity: 1, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 1, ease: "easeOut" }}
				viewport={{ once: true }}
				className="relative md:absolute 2xl:w-[500px] xl:w-[400px] xl:h-[700px] 
                   2xl:h-[800px] top-80 mr-10 right-0 hidden xl:block z-0"
			>
				<Image
					width={600}
					height={700}
					src="/Vector7.png"
					alt="Face 3"
					className="mx-auto"
				/>
			</motion.div>
		</div>
	);
}
