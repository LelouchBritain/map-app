import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { Visibility, Edit } from "@mui/icons-material";
import { NavLink, useLocation } from "react-router-dom";
import { useModeStore } from "../../store/modeStore";
import { useLayoutEffect, useRef, useState } from "react";
import type { TMode } from "../../interfaces/TModes";

import "./Header.css";

export default function Header() {
  const { mode, setMode } = useModeStore();
  const location = useLocation();

  const menuRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLAnchorElement>(null);
  const analyticsRef = useRef<HTMLAnchorElement>(null);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  useLayoutEffect(() => {
    const active =
      location.pathname === "/" ? mapRef.current : analyticsRef.current;

    if (!active || !menuRef.current) return;

    setIndicator({
      left: active.offsetLeft,
      width: active.offsetWidth,
    });
  }, [location.pathname]);

  const handleMode = (_: any, newMode: TMode) => {
    if (newMode) setMode(newMode);
  };

  return (
    <div className="main-header">
      <div className="main-header__container">
        <div className="header__menu" ref={menuRef}>
          <div
            className="glass-indicator"
            style={{
              width: indicator.width,
              transform: `translateX(${indicator.left}px)`,
            }}
          />

          <NavLink
            ref={mapRef}
            to="/"
            end
            className={({ isActive }) => `tab ${isActive ? "active" : ""}`}
          >
            Карта
          </NavLink>

          <NavLink
            ref={analyticsRef}
            to="/analytics"
            className={({ isActive }) => `tab ${isActive ? "active" : ""}`}
          >
            Аналитика
          </NavLink>
        </div>

        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={handleMode}
          sx={{
            bgcolor: "white",
            mb: 0.8,
            borderRadius: "10px",
            boxShadow: "0 3px 8px rgba(0,0,0,.25)",

            "& .MuiToggleButton-root.Mui-selected": {
              bgcolor: "#51b83a",
              color: "#fff",
            },

            "& .MuiToggleButton-root.Mui-selected .MuiSvgIcon-root": {
              color: "#fff",
            },
          }}
        >
          <ToggleButton value="watch">
            <Visibility />
          </ToggleButton>

          <ToggleButton value="edit">
            <Edit />
          </ToggleButton>
        </ToggleButtonGroup>
      </div>
    </div>
  );
}
