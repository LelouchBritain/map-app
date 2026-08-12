import { useEffect } from "react";
import { useMap } from "react-leaflet";
import type { IUnit } from "../../utils/zodValidator";

interface Props {
  focusedUnitId: number | null;
  units: IUnit[];
  onFinish: () => void;
}

export default function FlyToUnit({ focusedUnitId, units, onFinish }: Props) {
  const map = useMap();

  useEffect(() => {
    if (focusedUnitId === null) return;

    const unit = units.find((u) => u.id === focusedUnitId);

    if (!unit?.coordinates?.latitude || !unit?.coordinates?.longitude) {
      return;
    }

    map.flyTo([unit.coordinates.latitude, unit.coordinates.longitude], 12, {
      duration: 1.2,
    });

    onFinish();
  }, [focusedUnitId]);

  return null;
}
