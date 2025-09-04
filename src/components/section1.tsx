export default function Section1() {
	return (
		<div className="md:h-[calc(100vh-5.2rem)] w-full relative">
			<div className="relative md:h-[calc(100vh-5.2rem)] w-full md:w-2/3 flex flex-col items-center justify-center">
				<p className="uppercase title-outline text-3xl sm:text-5xl md:text-8xl text-center">
					Autant se cacher derrière quelque chose qui se voit
				</p>
			</div>
			<div className="relative md:absolute top-0 right-0 md:h-full">
				<img
					src="/face_1.png"
					alt="Face 1"
					className="mx-auto md:h-[calc(100vh-5.2rem)] w-full sm:w-2/3 md:w-full"
				/>
			</div>
			<div className="fil-rouge absolute left-1/2 top-140 max-h-70 overflow-hidden">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="501"
					height="491"
					viewBox="0 0 501 491"
					fill="none"
				>
					<path
						d="M2.65283 0.294189C2.65283 214.193 280.691 -70.6242 322.281 187.96C355.5 394.5 508 365.5 498 490.5"
						stroke="#E40000"
						stroke-width="5"
					/>
				</svg>
			</div>
		</div>
	);
}
