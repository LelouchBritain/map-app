"use client";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Button } from "@mui/material";
import MapClickHandler from "./MapClickHandler";
import { useState, type Dispatch, type SetStateAction } from "react";
import UnitInfoDialog from "../UnitInfoDialog/UnitInfoDialog";
import FlyToUnit from "./FlyToUnit";
import { useModeStore } from "../../store/modeStore";
import type { IUnit } from "../../utils/zodValidator";

import "./LeafletMap.css";

interface Props {
  unitsWithCoords: IUnit[];
  selectedUnitId: number | null;
  tempPosition: L.LatLng | null;
  setTempPosition: Dispatch<SetStateAction<L.LatLng | null>>;
  focusedUnitId: number | null;
  setFocusedUnitId: Dispatch<SetStateAction<number | null>>;
}

const bounds: [[number, number], [number, number]] = [
  [45.6239, 67.0319], // юго-запад
  [51.5079, 77.978], // северо-восток
];

export const icon = new L.Icon({
  iconUrl: "ico-marker.svg",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

export default function LeafletMap({
  unitsWithCoords,
  selectedUnitId,
  tempPosition,
  setTempPosition,
  focusedUnitId,
  setFocusedUnitId,
}: Props) {
  const [infoUnit, setInfoUnit] = useState<IUnit | null>(null);

  const mode = useModeStore((state) => state.mode);

  return (
    <>
      <MapContainer
        center={[49.8, 73.1]}
        zoom={11}
        scrollWheelZoom={true}
        maxBounds={bounds}
        maxBoundsViscosity={1.0}
        crs={L.CRS.EPSG3857}
        maxZoom={12}
        minZoom={7}
      >
        <TileLayer url="tiles/{z}/{x}/{y}.png" />
        {unitsWithCoords.length > 0 &&
          unitsWithCoords.map((unit) => (
            <Marker
              key={unit.id}
              title={unit.name}
              icon={icon}
              autoPanOnFocus
              position={[
                unit.coordinates?.latitude ?? 0,
                unit.coordinates?.longitude ?? 0,
              ]}
              eventHandlers={{
                click: () => {
                  if (mode === "watch") {
                    setFocusedUnitId(unit.id);
                  }
                },
              }}
            >
              <Popup>
                <div className="marker-popup">
                  <div className="marker-popup__container">
                    <p>Название: {unit.name}</p>
                    <p>Структура: {unit.unitSpec}</p>
                    <p>Адрес: {unit.adress}</p>
                  </div>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => setInfoUnit(unit)}
                  >
                    Подробная информация
                  </Button>
                </div>
              </Popup>
            </Marker>
          ))}

        {tempPosition && <Marker position={tempPosition} icon={icon} />}

        <MapClickHandler
          enabled={selectedUnitId !== null}
          onClick={setTempPosition}
        />

        <FlyToUnit
          focusedUnitId={focusedUnitId}
          units={unitsWithCoords}
          onFinish={() => setFocusedUnitId(null)}
        />
      </MapContainer>
      <UnitInfoDialog
        open={!!infoUnit}
        unit={infoUnit}
        onClose={() => setInfoUnit(null)}
      />
    </>
  );
}
