export function Section4() {
	return (
		<div className="w-full relative mt-26 px-26">
			<p className="text-outline text-md sm:text-2xl md:text-3xl w-full text-center">
				Depuis 20 ans, la boutique est un havre de création à
				Saint-Germain-en-Laye pour les amateurs de belles montures, de
				design pointu et d’artisanat exigeant. Un lieu où chaque paire
				raconte une histoire, choisie pour révéler une personnalité à
				travers son regard.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-16 sm:px-16 mt-16">
                <img src="/img_s4_1.png" className="rounded-[200px] w-full mx-auto"  />
                <img src="/img_s4_2.png" className="rounded-full w-full mx-auto aspect-square my-auto"  />
                <img src="/img_s4_3.png" className="rounded-[200px] w-full mx-auto" />
            </div>
		</div>
	);
}
