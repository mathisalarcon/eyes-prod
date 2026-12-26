import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Head from "next/head";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"]
})

export const metadata: Metadata = {
	metadataBase: new URL("https://eyes-prod.pistack.fr"),
	title: "Eye's Prod - Lunettes de créateurs à Saint-Germain-en-Laye",
	description:
		"Découvrez Eye's Prod, opticien à Saint-Germain-en-Laye. Lunettes modernes et vintage de créateurs d’exception.",
	keywords: [
		"lunettes Saint-Germain-en-Laye",
		"opticien Saint-Germain-en-Laye",
		"lunettes de créateurs",
		"boutique de lunettes",
		"montures originales",
		"lunettes vintage",
		"Peter and May",
		"Weareannu",
		"Folk",
		"Wissing",
		"Emmanuelle Khanh",
		"Pantos Paris",
		"Cutler and Gross",
		"Mascot",
		"Masahiro Maruyama",
		"Alhem",
		"EYEVAN",
		"Aude Hérouard",
		"Jean-Philippe Joly",
		"Albert Duval",
		"Brique et la Violette",
		"Anne et Valentin",
	],
	openGraph: {
		title: "Eye's Prod - Lunettes de créateurs à Saint-Germain-en-Laye",
		description:
			"Boutique de lunettes haut de gamme à Saint-Germain-en-Laye. Découvrez nos créateurs : Peter and May, Weareannu, Folk, Wissing, Emmanuelle Khanh, Pantos Paris, Cutler and Gross, Mascot, Masahiro Maruyama, Alhem, EYEVAN, Aude Hérouard, Jean-Philippe Joly, Albert Duval, Brique et la Violette, Anne et Valentin.",
		url: "https://eyes-prod.pistack.fr",
		siteName: "Eye's Prod",
		type: "website",
		locale: "fr_FR",
		images: [
			{
				url: "/logo_rouge.png",
				width: 1200,
				height: 630,
				alt: "Eye's Prod - Lunettes de créateurs",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Eye's Prod - Lunettes de créateurs à Saint-Germain-en-Laye",
		description:
			"Découvrez Eye's Prod et ses marques : Peter and May, Weareannu, Folk, Wissing, Emmanuelle Khanh, Pantos Paris, Cutler and Gross, Mascot, Masahiro Maruyama, Alhem, EYEVAN, Aude Hérouard, Jean-Philippe Joly, Albert Duval, Brique et la Violette, Anne et Valentin.",
		images: ["/logo_rouge.png"],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const schema = {
		"@context": "https://schema.org",
		"@type": "Store",
		name: "Eye's Prod",
		url: "https://eyesprod.fr",
		image: "https://eyesprod.fr/logo_rouge.png",
		logo: "https://eyesprod.fr/logo.png",
		telephone: "+33 1 39 04 00 41",
		address: {
			"@type": "PostalAddress",
			streetAddress: "22 Rue de Poissy",
			addressLocality: "Saint-Germain-en-Laye",
			postalCode: "78100",
			addressCountry: "FR",
		},
		geo: {
			"@type": "GeoCoordinates",
			latitude: 48.8966,
			longitude: 2.0943,
		},
		openingHours: ["Tu-Sa 10:00-19:00"],
		brand: [
			{ "@type": "Brand", name: "Emmanuelle Khanh" },
			{ "@type": "Brand", name: "Peter and May" },
			{ "@type": "Brand", name: "Weareannu" },
			{ "@type": "Brand", name: "Pantos Paris" },
			{ "@type": "Brand", name: "Cutler and Gross" },
			{ "@type": "Brand", name: "Mascot" },
			{ "@type": "Brand", name: "Masahiro Maruyama" },
			{ "@type": "Brand", name: "Alhem" },
			{ "@type": "Brand", name: "EYEVAN" },
			{ "@type": "Brand", name: "Aude Hérouard" },
			{ "@type": "Brand", name: "Jean-Philippe Joly" },
			{ "@type": "Brand", name: "Albert Duval" },
			{ "@type": "Brand", name: "Brique et la Violette" },
			{ "@type": "Brand", name: "Anne et Valentin" },
		],
		sameAs: ["https://www.instagram.com/eyesprodshop"],
	};
	return (
		<html lang="fr">
			<Head>
				<script
					type="application/ld+json"
					// on stringifie ton JSON
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			</Head>
			<body className={`${poppins.className} antialiased`}>
				{children}
			</body>
		</html>
	);
}
