import {
  CalendarDays,
  ClipboardCheck,
  Zap,
  Hammer,
  Droplets,
  MapPin,
  Music2,
  Heart,
  Users,
  Send,
  Rocket,
  Layers,
  Globe,
  FolderOpen,
  Check,
  Utensils,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { OrbitingCircles } from "./Orbit";
import { sectors, type Sector } from "./sectors";
import s from "./Industry.module.css";

function House({ roof }: { roof: boolean }) {
  return (
    <svg
      viewBox="0 0 500 310"
      className={s.house}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path
        strokeDasharray="4 6"
        opacity=".6"
        d="M25 183 223 285 472 155M70 34v210M228 93v207M430 28v190M38 89 238 187 465 77"
      />
      <path fill="#181818" d="M70 194 226 270 431 172 276 102Z" />
      <path fill="#F7F7F2" d="M84 179V102L154 48 230 94V248Z" />
      <path fill="#33177a" d="M230 94 415 38V163L230 248Z" />
      <path fill="#6433C7" d="M105 189v-65l40 19v64zM165 218v-64l44 21v64z" />
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          fill={i === 2 ? "#C6F24E" : "#6433C7"}
          d={`M${248 + 32 * i} ${154 - 14 * i}l23 -10v57l-23 10z`}
        />
      ))}
      <g transform={roof ? "translate(0 -23)" : ""}>
        <path fill="#C6F24E" d="M65 108 268 25 348 9 150 42 65 108Z" />
        <path
          fill={roof ? "#C6F24E" : "#a78cea"}
          d="M150 42 348 9 438 67 235 154Z"
        />
        <path
          fill="#181818"
          d="M235 154 438 67v9L235 164 150 52 65 117v-9l85-66z"
        />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M${172 + 22 * i} ${38 - 3.65 * i}L${257 + 22.55 * i} ${144 - 9.65 * i}`}
            opacity=".45"
          />
        ))}
      </g>
    </svg>
  );
}
export function Scene({ id }: { id: Sector }) {
  const [, kind, label, title, a, b, c] = sectors[id];
  const Icon =
    id === "electricians" ? Zap : id === "plumbers" ? Droplets : Hammer;
  return (
    <figure
      className={s.scene}
      data-kind={kind}
      aria-label={"Illustrative example · " + label}
    >
      <div className={s.set}>
        {kind === "build" ? (
          <>
            <House roof={id === "roofers"} />
            <div className={s.plate}>
              <MapPin />
              <strong>{title}</strong>
              <span>
                {a} · {b}
              </span>
            </div>
          </>
        ) : kind === "diary" ? (
          <div className={s.diary}>
            <div>
              <CalendarDays />
              {label}
            </div>
            <div className={s.week}>
              {["M", "T", "W", "T", "F"].map((v, i) => (
                <div
                  key={i}
                  data-selected={
                    i === (id === "education" ? 3 : id === "dentists" ? 0 : 2)
                  }
                >
                  {v}
                  <b>{8 + i}</b>
                </div>
              ))}
            </div>
            <div className={s.slot}>
              <Clock />
              <div>
                <strong>{title}</strong>
                <span>
                  {b} · {a}
                </span>
              </div>
              <Check />
            </div>
          </div>
        ) : kind === "record" ? (
          <>
            <div className={s.vinyl} />
            <div className={s.sleeve}>
              <Music2 />
              Live in
              <br />
              Belfast
              <div className={s.wave}>
                {Array.from({ length: 33 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      height:
                        18 +
                        Math.round(
                          75 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)),
                        ) +
                        "%",
                    }}
                  />
                ))}
              </div>
              <span>
                {a}　 /　 {b}
              </span>
            </div>
          </>
        ) : kind === "menu" ? (
          <>
            <div className={s.dish}>
              <Utensils />
            </div>
            <div className={s.menu}>
              <span>FRIDAY　 /　 DINNER</span>
              <strong>
                Supper
                <br />
                club.
              </strong>
              <span>Garden pea soup</span>
              <span>Roast hake & fennel</span>
              <span>Lemon tart</span>
            </div>
            <div className={s.tag}>
              {a}　·　{b}
            </div>
          </>
        ) : kind === "orbit" ? (
          <div className={s.orbit}>
            <div>{id === "charities" ? <Heart /> : <Rocket />}</div>
            <OrbitingCircles path={false} duration={34}>
              <Globe />
              <Users />
              <Layers />
              <Send />
            </OrbitingCircles>
          </div>
        ) : kind === "file" ? (
          <div className={s.folder}>
            <div>
              <FolderOpen />
              {label}
            </div>
            <strong>{title}</strong>
            <span>{a}</span>
            <div className={s.tab}>
              {c}
              <ArrowUpRight />
            </div>
          </div>
        ) : (
          <>
            <div className={s.job}>
              <div>
                <ClipboardCheck />
                {label}
              </div>
              <strong>{title}</strong>
              <div>
                <MapPin />
                {b}　 /　{a}
              </div>
              <span>{c}</span>
            </div>
            <div className={s.tool}>
              <Icon />
            </div>
          </>
        )}
      </div>
      <figcaption>Example　 /　 {kind === "orbit" ? title : label}</figcaption>
    </figure>
  );
}
