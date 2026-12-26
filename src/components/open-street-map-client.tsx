"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix icône cassée de Leaflet en Next.js (classique)
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl:
		"https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
	iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
	shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function OpenStreetMap() {
	// 22 Rue de Poissy, Saint-Germain-en-Laye
	const center: [number, number] = [48.89725362412317, 2.0905027834657757];

	return (
		<MapContainer
			center={center}
			zoom={15}
			scrollWheelZoom={false}
			style={{ width: "100%", height: "400px" }}
		>
			<TileLayer
				attribution="&copy; OpenStreetMap contributors"
				url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
			/>
			<Marker position={center}>
				<Popup>
					22 Rue de Poissy
					<br />
					Saint-Germain-en-Laye
				</Popup>
			</Marker>
		</MapContainer>
	);
}
