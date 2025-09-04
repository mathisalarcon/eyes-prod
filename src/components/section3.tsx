export function Section3() {
	return (
		<div className="w-full relative md:mt-26 ">
			<div className="flex flex-col items-center justify-center md:justify-start gap-16 py-26 w-full md:w-1/2 ">
				<div className="flex flex-col items-center justify-center gap-4 w-full mx-auto">
					<h2 className="text-5xl font-semibold text-center">
						Bienvenue chez Eyes Prod
					</h2>
					<p className="text-outline text-3xl text-center">
						Là où votre regard prend tout son sens.
					</p>
					<p className="text-2xl font-semibold text-center">
						22 Rue de Poissy, 78100 Saint-Germain-en-Laye
					</p>
				</div>
				<div className="flex items-center justify-center gap-8 w-full">
					<img
						src="img_s3.png"
						alt="Boss de Eye's Prod"
						className="w-[714px] rounded-[173px] img-shadow"
					/>
				</div>
			</div>
			{
				<div className="relative md:absolute top-0 right-0">
					<img
						src="/face_3.png"
						alt="Face 3"
						className="mx-auto md:h-[calc(100vh-5.2rem)] w-full sm:w-2/3 md:w-full"
					/>
				</div>
			}
		</div>
	);
}
