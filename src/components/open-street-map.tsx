import dynamic from "next/dynamic";

const OpenStreetMap = dynamic(() => import("./open-street-map-client"), {
	ssr: false,
});

export default OpenStreetMap;
