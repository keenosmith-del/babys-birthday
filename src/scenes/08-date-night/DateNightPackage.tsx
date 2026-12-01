import type { DateNightResponse } from "../../content/dateNight";

import {
  TelevisionDrawing,
  SnackTrayDrawing,
  OnesieDrawing,
  SocksDrawing,
} from "./DateNightIllustrations";

interface DateNightPackageProps {
  response: DateNightResponse;
}

export default function DateNightPackage({ response }: DateNightPackageProps) {
  return (
    <svg
      className="date-artwork"
      viewBox="0 0 360 290"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Movie night with ${response.genre.toLowerCase()}, ${response.onesie.toLowerCase()} onesie and ${response.socks.toLowerCase()} socks`}
    >
      {/* Soft composition shadow */}

      <ellipse
        cx="180"
        cy="277"
        rx="157"
        ry="7"
        fill="#000000"
        opacity="0.035"
      />

      {/* Linen surface */}

      <rect x="13" y="157" width="334" height="112" rx="15" fill="#E8DED0" />

      <rect x="21" y="165" width="318" height="96" rx="9" fill="#F5F1EB" />

      {/* Selected movie */}

      <g transform="translate(13 19) scale(0.96)">
        <TelevisionDrawing genre={response.genre} />
      </g>

      {/* Selected onesie */}

      <g transform="translate(225 5) scale(0.72)">
        <OnesieDrawing onesie={response.onesie} />
      </g>

      {/* Her selected snack assortment */}

      <g transform="translate(17 176) scale(0.48)">
        <SnackTrayDrawing snacks={response.snacks} />
      </g>

      {/* Folded blanket */}

      <g transform="translate(180 219)">
        <rect width="148" height="36" rx="8" fill="#D6DCD2" stroke="#BBC6B6" />

        <path
          d="M12 11 H136 M12 21 H136"
          stroke="#FFFFFF"
          strokeOpacity="0.4"
        />

        <path d="M18 1 V35 M27 1 V35" stroke="#B6C0B0" strokeOpacity="0.6" />
      </g>

      {/* Selected cosy socks */}

      <g transform="translate(216 166) scale(0.63)">
        <SocksDrawing socks={response.socks} />
      </g>

      {/* Small movie-night ticket */}

      <g transform="translate(173 177) rotate(-9)">
        <rect width="62" height="31" rx="3" fill="#EBD7DC" stroke="#D9B9BE" />

        <path d="M46 3 V28" stroke="#B98D96" strokeDasharray="2 2" />

        <text
          x="24"
          y="13"
          textAnchor="middle"
          fontSize="6"
          letterSpacing="0.8"
          fontFamily="Helvetica, Arial, sans-serif"
          fill="#91636D"
        >
          MOVIE
        </text>

        <text
          x="24"
          y="22"
          textAnchor="middle"
          fontSize="6"
          fontFamily="Helvetica, Arial, sans-serif"
          fill="#91636D"
        >
          NIGHT
        </text>

        <path
          d="
            M54 11
            C48 5 45 13 54 20
            C63 13 60 5 54 11
            Z
          "
          fill="#B98D96"
        />
      </g>
    </svg>
  );
}
