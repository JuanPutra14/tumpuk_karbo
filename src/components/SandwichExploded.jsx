import { useState } from "react";
import { motion } from "framer-motion";
import { INGREDIENTS } from "../data/site";
import SandwichLayer from "./SandwichLayer";

const EASE = [0.22, 1, 0.36, 1];
const N = INGREDIENTS.length;

export default function SandwichExploded({ width = 300 }) {
  const [open, setOpen] = useState(false);
  const [selectedIngredient, setSelectedIngredient] = useState(null);

  // Buka sandwich
  const handleOpen = () => {
    setOpen(true);
    setSelectedIngredient(null);
  };

  // Klik bahan
  const handleIngredientClick = (e, item) => {
    e.stopPropagation();

    if (!open) return;

    setSelectedIngredient((current) => (current === item.id ? null : item.id));
  };

  // Tutup sandwich
  const handleClose = () => {
    setOpen(false);
    setSelectedIngredient(null);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Sandwich interaktif */}
      <div
        className="relative select-none"
        onClick={!open ? handleOpen : undefined}
      >
        {/* glow di belakang */}
        <div className="absolute left-1/2 top-1/2 -z-10 h-[120%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-leaf-soft blur-3xl" />

        {INGREDIENTS.map((item, i) => {
          const isLeft = i % 2 === 0;
          const isSelected = selectedIngredient === item.id;

          return (
            <motion.div
              key={item.id + i}
              initial={false}
              animate={{
                marginTop: i === 0 ? 0 : open ? 75 : -14,
                y: 0,
              }}
              whileHover={{
                scale: open ? 1.035 : 1.02,
              }}
              transition={{
                duration: 0.55,
                ease: EASE,
                delay: open ? i * 0.06 : (N - i) * 0.04,
              }}
              style={{
                zIndex: open ? i + 10 : N - i,
              }}
              className="group relative"
            >
              {/* =========================
                  BAHAN
              ========================== */}
              <div
                onClick={(e) => handleIngredientClick(e, item)}
                className={`
                  cursor-pointer
                  ${open ? "pointer-events-auto" : ""}
                `}
              >
                <SandwichLayer id={item.id} width={width} />
              </div>

              {/* =========================
                  LABEL DESKTOP
              ========================== */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isSelected ? 1 : 0,
                  x: isSelected ? 0 : isLeft ? -24 : 24,
                }}
                transition={{
                  duration: 0.4,
                  ease: EASE,
                }}
                className={`
                  pointer-events-none absolute top-1/2 hidden
                  w-[min(260px,25vw)]
                  -translate-y-1/2
                  md:block
                  ${isLeft ? "right-full mr-6" : "left-full ml-6"}
                `}
              >
                <div className="rounded-2xl border border-leaf/20 bg-white/95 p-4 shadow-card backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-leaf-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-pine-light">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="mt-2 font-extrabold text-pine">{item.name}</h4>

                  <p className="mt-1 text-sm leading-relaxed text-ink/60">
                    {item.desc}
                  </p>
                </div>

                {/* Garis penghubung */}
                <div
                  className={`
                    absolute top-1/2 h-[2px] w-6
                    -translate-y-1/2 bg-leaf/40
                    ${isLeft ? "left-full" : "right-full"}
                  `}
                />
              </motion.div>

              {/* =========================
                  LABEL MOBILE
              ========================== */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isSelected ? 1 : 0,
                  height: isSelected ? "auto" : 0,
                }}
                transition={{
                  duration: 0.4,
                  ease: EASE,
                }}
                className="overflow-hidden text-center md:hidden"
              >
                <p className="pb-1 pt-2 text-xs font-bold text-pine">
                  {item.name}{" "}
                  <span className="font-medium text-ink/50">— {item.desc}</span>
                </p>
              </motion.div>
            </motion.div>
          );
        })}

        {/* Piring / bayangan */}
        <motion.div
          initial={false}
          animate={{
            marginTop: open ? 40 : 10,
          }}
          transition={{
            duration: 0.55,
            ease: EASE,
          }}
          className="mx-auto h-4 rounded-[50%] bg-pine/15 blur-[6px]"
          style={{
            width: width * 1.05,
          }}
        />
      </div>

      {/* Hint */}
      <motion.button
        onClick={open ? handleClose : handleOpen}
        animate={{ opacity: 1 }}
        className="mt-10 rounded-full border border-pine/20 bg-white px-6 py-2.5 text-sm font-bold text-pine shadow-card transition hover:bg-pine hover:text-cream"
      >
        {open ? "Tutup Tumpukan ✕" : "Lihat Isinya"}
      </motion.button>
    </div>
  );
}
