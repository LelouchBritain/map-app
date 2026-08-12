import "leaflet/dist/leaflet.css";
import UnitsList from "../../components/UnitsList/UnitsList";
import LeafletMap from "../../components/LeafletMap/LeafletMap";
import { useFileStore } from "../../store/fileStore";
import { useEffect, useMemo, useState } from "react";
import { useModeStore } from "../../store/modeStore";
import type { IUnit } from "../../utils/zodValidator";

import "./MainPage.css";

export interface ISortedUnits {
  withCoordinates: IUnit[];
  withoutCoordinates: IUnit[];
}

export default function MainPage() {
  const content = useFileStore((state) => state.content);
  const mode = useModeStore((state) => state.mode);

  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null);
  const [tempPosition, setTempPosition] = useState<L.LatLng | null>(null);
  const [focusedUnitId, setFocusedUnitId] = useState<number | null>(null);

  const sortedUnits: ISortedUnits = useMemo(() => {
    const withCoordinates = content.units.filter(
      (unit): unit is IUnit => unit.coordinates !== null,
    );
    const withoutCoordinates = content.units.filter(
      (unit): unit is IUnit => unit.coordinates === null,
    );

    return {
      withCoordinates,
      withoutCoordinates,
    };
  }, [content]);

  useEffect(() => {
    if (mode === "watch") {
      setSelectedUnitId(null);
      setTempPosition(null);
    }
  }, [mode]);

  return (
    <>
      <div className="map-units">
        <>
          <div className="map-container">
            <LeafletMap
              unitsWithCoords={sortedUnits.withCoordinates}
              selectedUnitId={selectedUnitId}
              tempPosition={tempPosition}
              setTempPosition={setTempPosition}
              focusedUnitId={focusedUnitId}
              setFocusedUnitId={setFocusedUnitId}
            />
          </div>

          <div className="units-container">
            <UnitsList
              sortedUnits={sortedUnits}
              selectedUnitId={selectedUnitId}
              setSelectedUnitId={setSelectedUnitId}
              tempPosition={tempPosition}
              setTempPosition={setTempPosition}
              setFocusedUnitId={setFocusedUnitId}
            />
          </div>
        </>
      </div>
    </>
  );
}
