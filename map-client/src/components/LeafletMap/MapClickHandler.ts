import { useMapEvents } from "react-leaflet";

export default function MapClickHandler({
  enabled,
  onClick,
}: {
  enabled: boolean;
  onClick: (latlng: L.LatLng) => void;
}) {
  useMapEvents({
    click(e) {
      if (!enabled) return;

      onClick(e.latlng);
    },
  });

  return null;
}
