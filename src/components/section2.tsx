

export function Section2() {
	return (
		<div className="w-full relative md:h-screen">
			<div className="w-2/3 flex flex-col items-center justify-start gap-8 mx-auto md:float-end py-26">
				<h2 className="text-5xl font-semibold w-2/3 text-center">
					L'expertise à l'origine de chaque sélection
				</h2>
				<div className="flex items-center justify-end gap-8 w-full">
					<p className="text-outline text-3xl text-right w-[420px]">
						chaque modèle est choisi avec passion, pour ne proposer
						que des pièces coup de cœur. des formes, des couleurs,
						des personnalités. chaque pièce à quelque chose à vous
						dire.
					</p>
					<img
						src="img_s2.png"
						alt="Boss de Eye's Prod"
						className="w-1/3 rounded-[171px] img-shadow md:mr-16"
					/>
				</div>
			</div>
			<div className="relative md:absolute bottom-0 left-0 md:h-full">
				<img
					src="/face_2.png"
					alt="Face 2"
					className="mx-auto md:h-[calc(100vh-5.2rem)] w-full sm:w-2/3 md:w-full"
				/>
			</div>
			<div className="fil-rouge absolute w-full left-1/3 top-10 -z-10 h-auto">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="930"
					height="753"
					viewBox="0 0 930 753"
					fill="none"
				>
					<path
						d="M 409 202 C 438 285 622 186 916 273 C 1159 318 1113 790 687 750 C 392.5 707.979 250.527 658.564 197 626.5 C 106.803 572.469 359.012 491.622 283 648 C 190.296 838.719 45.5 716 3 648"
						stroke="#E40000"
						stroke-width="5"
					/>
				</svg>
			</div>
		</div>
	);
}
