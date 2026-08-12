import { Tooltip } from "@mui/material";

interface Props {
  children: React.ReactNode;
  elem: React.ReactElement;
}

export default function InfoHover({ elem, children }: Props) {
  return (
    <>
      <Tooltip
        arrow
        placement="right"
        enterDelay={300}
        title={<>{children}</>}
        sx={{ cursor: "help" }}
      >
        {elem}
      </Tooltip>
    </>
  );
}
