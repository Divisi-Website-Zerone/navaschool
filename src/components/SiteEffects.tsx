"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Perilaku interaktif preview, di-port dari script inline index.html:
 *  0. Loader pembuka (intro) — hanya di beranda.
 *  1. Hero collage: klik ornamen -> ledakan partikel / ganti warna (tanpa mouse-follow).
 *  2. Carousel Life at: tombol Sebelumnya/Berikutnya, drag mouse, bubble "Lihat ..." ikut kursor.
 *  3. Dua navbar: floating muncul saat digulir, dropdown klik, menu HP, hitung naik statistik.
 *  4. Video profil sekolah (slideshow foto): autoplay saat terlihat, klik segmen untuk lompat.
 *  5. Saringan Guru/Staff di halaman Guru & Staff.
 *
 * Routing hash preview (#/...) TIDAK di-port: rute di sini rute Next.js sungguhan,
 * jadi bagian routing/penutup halaman dari script preview sengaja tidak dipakai.
 * Tombol Escape di halaman submenu kembali ke beranda (router.push "/").
 */

const $ = <T extends Element = Element>(sel: string): T | null => document.querySelector(sel);
const $$ = <T extends Element = Element>(sel: string): T[] => Array.from(document.querySelectorAll(sel));
const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function SiteEffects() {
  const pathname = usePathname();
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  const timers = useRef<number[]>([]);
  const rafs = useRef<number[]>([]);

  // ---- sekali seumur layout: navbar, scroll, Escape, klik di luar menu ----
  useEffect(() => {
    const staticHeader = $("#siteHeader") as HTMLElement | null;
    const floatingHeader = $("#floatingHeader") as HTMLElement | null;
    let floatingShown = false;

    const closeDropdowns = (except: Element | null) => {
      $$(".nav-item.is-open").forEach((item) => {
        if (item === except) return;
        item.classList.remove("is-open");
        const btn = item.querySelector(".nav-drop-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    };
    const closeMenus = () => {
      closeDropdowns(null);
      $$(".site-header.nav-open").forEach((h) => {
        h.classList.remove("nav-open");
        const b = h.querySelector(".nav-burger");
        if (b) {
          b.setAttribute("aria-expanded", "false");
          b.setAttribute("aria-label", "Buka menu navigasi");
        }
      });
    };
    const onScroll = () => {
      const threshold = staticHeader ? staticHeader.offsetTop + staticHeader.offsetHeight + 16 : 90;
      const show = window.scrollY > threshold;
      if (show === floatingShown) return;
      floatingShown = show;
      document.body.classList.toggle("show-floating-nav", show);
      if (floatingHeader) floatingHeader.setAttribute("aria-hidden", String(!show));
      closeMenus();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    $$(".nav-drop-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".nav-item");
        if (!item) return;
        const willOpen = !item.classList.contains("is-open");
        closeDropdowns(item);
        item.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
      const item = btn.closest(".nav-item");
      if (item) {
        item.addEventListener("mouseenter", () => {
          if (!window.matchMedia("(hover: hover) and (min-width: 901px)").matches) return;
          if (!item.classList.contains("is-open")) closeDropdowns(null);
        });
      }
    });

    $$(".site-header").forEach((header) => {
      const burger = header.querySelector(".nav-burger");
      if (!burger) return;
      burger.addEventListener("click", () => {
        const open = header.classList.toggle("nav-open");
        if (!open) closeDropdowns(null);
        burger.setAttribute("aria-expanded", String(open));
        burger.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      });
      header.querySelectorAll("nav.main a").forEach((a) => {
        a.addEventListener("click", () => {
          closeMenus();
          document.body.classList.add("dropdown-suppressed");
          (a as HTMLElement).blur();
        });
      });
      header.querySelectorAll(".nav-item").forEach((item) => {
        item.addEventListener("mouseleave", () => document.body.classList.remove("dropdown-suppressed"));
      });
      header.querySelectorAll(".nav-drop-btn").forEach((btn) => {
        btn.addEventListener("focus", () => document.body.classList.remove("dropdown-suppressed"));
      });
    });

    // Badge lingkaran footer: kembali ke atas halaman yang sedang dibuka.
    $$(".foot-top").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        (a as HTMLElement).blur();
        window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
      });
    });

    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!t.closest(".site-header")) closeMenus();
      else if (!t.closest(".nav-item")) closeDropdowns(null);
    };
    document.addEventListener("click", onDocClick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const openItem = document.querySelector(".nav-item.is-open");
      closeMenus();
      if (openItem) {
        const btn = openItem.querySelector(".nav-drop-btn") as HTMLElement | null;
        if (btn) btn.focus();
        return;
      }
      // Di halaman submenu, Escape kembali ke beranda.
      if (window.location.pathname !== "/") routerRef.current.push("/");
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- tiap pindah rute: intro, collage, carousel, video profil, filter, counter ----
  useEffect(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    rafs.current.forEach((r) => cancelAnimationFrame(r));
    timers.current = [];
    rafs.current = [];
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };

    // 0. Intro pembuka (hanya ada di beranda).
    const intro = $("#intro") as HTMLElement | null;
    const media = $("#introMedia") as HTMLElement | null;
    const introName = $("#introName");
    if (intro && media && introName) {
      if (reduced()) {
        intro.remove();
      } else {
        document.body.classList.add("intro-lock");
        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          document.body.classList.remove("intro-lock");
          intro.remove();
        };
        later(finish, 8000);
        later(() => introName.classList.add("is-show"), 1500);
        later(() => {
          const target = document.querySelector(".card-a") as HTMLElement | null;
          if (!target) {
            intro.style.transition = "opacity 0.6s ease";
            intro.style.opacity = "0";
            later(finish, 650);
            return;
          }
          const r = target.getBoundingClientRect();
          media.style.left = "0px";
          media.style.top = "0px";
          media.style.width = window.innerWidth + "px";
          media.style.height = window.innerHeight + "px";
          void media.offsetWidth;
          media.classList.add("is-shrinking");
          media.style.left = r.left + "px";
          media.style.top = r.top + "px";
          media.style.width = r.width + "px";
          media.style.height = r.height + "px";
          media.style.borderRadius = "2rem";
          later(finish, 1450);
        }, 3500);
      }
    }

    // 1. Hero collage: burst partikel & ganti warna saat diklik.
    const collage = $("#heroCollage") as HTMLElement | null;
    if (collage && !reduced()) {
      const palette = ["#b3a1f2", "#93d2f0", "#8cb573", "#a78eef", "#7cc4e8", "#f2c14e"];
      const burst = (el: Element) => {
        const host = collage.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2 - host.left;
        const cy = r.top + r.height / 2 - host.top;
        for (let i = 0; i < 10; i++) {
          const bit = document.createElement("span");
          bit.className = "burst-bit";
          bit.style.background = palette[i % palette.length];
          bit.style.borderRadius = i % 2 ? "50%" : "3px";
          bit.style.left = cx + "px";
          bit.style.top = cy + "px";
          collage.appendChild(bit);
          const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
          const dist = 38 + Math.random() * 42;
          const dx = Math.cos(ang) * dist;
          const dy = Math.sin(ang) * dist - 12;
          const anim = bit.animate(
            [
              { transform: "translate(-50%, -50%) rotate(0deg) scale(1)", opacity: 1 },
              {
                transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${Math.random() * 260 - 130}deg) scale(0.4)`,
                opacity: 0,
              },
            ],
            { duration: 650 + Math.random() * 250, easing: "cubic-bezier(.2,.7,.3,1)" },
          );
          anim.onfinish = () => bit.remove();
        }
      };
      collage.querySelectorAll("[data-burst]").forEach((el) => el.addEventListener("click", () => burst(el)));
      collage.querySelectorAll("[data-cycle]").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = (parseInt(el.getAttribute("data-idx") || "0", 10) + 1) % palette.length;
          el.setAttribute("data-idx", String(idx));
          if (el.classList.contains("orn-ring")) (el as HTMLElement).style.borderColor = palette[idx];
          else (el as HTMLElement).style.background = palette[idx];
          burst(el);
        });
      });
      const pill = $("#pillRings") as HTMLElement | null;
      if (pill) {
        const pillColors = ["#b7a6f5", "#93d2f0", "#8cb573", "#f2c14e"];
        let pIdx = 0;
        pill.addEventListener("click", () => {
          pIdx = (pIdx + 1) % pillColors.length;
          pill.style.background = pillColors[pIdx];
          burst(pill);
        });
      }
    }

    // 2. Carousel Life at: tombol, drag, bubble ikut kursor.
    const track = $("#lifeTrack") as HTMLElement | null;
    const prev = $("#lifePrev") as HTMLButtonElement | null;
    const next = $("#lifeNext") as HTMLButtonElement | null;
    if (track && prev && next) {
      const step = () => {
        const card = track.querySelector(".life-card");
        if (!card) return 320;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return card.getBoundingClientRect().width + gap;
      };
      const update = () => {
        prev.disabled = track.scrollLeft <= 4;
        next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      };
      prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
      next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();

      let dragDown = false;
      let dragMoved = false;
      let dragStartX = 0;
      let dragStartScroll = 0;
      let suppressClick = false;
      let settleTimer = 0;
      track.addEventListener("dragstart", (e) => e.preventDefault());
      track.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch" || e.button !== 0) return;
        dragDown = true;
        dragMoved = false;
        dragStartX = e.clientX;
        dragStartScroll = track.scrollLeft;
      });
      const onMove = (e: PointerEvent) => {
        if (!dragDown) return;
        const dx = e.clientX - dragStartX;
        if (!dragMoved && Math.abs(dx) > 6) {
          dragMoved = true;
          track.classList.add("is-dragging");
        }
        if (dragMoved) track.scrollLeft = dragStartScroll - dx;
      };
      const endDrag = () => {
        if (!dragDown) return;
        dragDown = false;
        if (!dragMoved) return;
        dragMoved = false;
        suppressClick = true;
        window.setTimeout(() => (suppressClick = false), 350);
        track.classList.remove("is-dragging");
        const max = track.scrollWidth - track.clientWidth;
        const target = Math.max(0, Math.min(max, Math.round(track.scrollLeft / step()) * step()));
        track.classList.add("is-settling");
        track.scrollTo({ left: target, behavior: reduced() ? "auto" : "smooth" });
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          track.classList.remove("is-settling");
          update();
        }, reduced() ? 0 : 500);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", endDrag);
      window.addEventListener("pointercancel", endDrag);
      window.addEventListener("blur", endDrag);
      track.addEventListener(
        "click",
        (e) => {
          if (!suppressClick) return;
          e.preventDefault();
          e.stopPropagation();
          suppressClick = false;
        },
        true,
      );

      let bubbleCard: Element | null = null;
      let bubbleEl: HTMLElement | null = null;
      const bubbleTarget = { x: 0, y: 0 };
      const bubblePos = { x: 0, y: 0 };
      let bubbleRaf: number | null = null;
      let lastClient: { x: number; y: number } | null = null;
      const bubbleAim = (clientX: number, clientY: number) => {
        if (!bubbleCard || !bubbleEl) return;
        const rect = bubbleCard.getBoundingClientRect();
        const half = bubbleEl.offsetWidth / 2;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        bubbleTarget.x =
          rect.width - half * 2 - 24 < 0
            ? rect.width / 2
            : Math.max(half + 12, Math.min(rect.width - half - 12, x));
        bubbleTarget.y = y;
        bubbleEl.classList.toggle("is-below", y < bubbleEl.offsetHeight + 30);
      };
      const bubbleRender = () => {
        if (!bubbleEl) return;
        bubbleEl.style.setProperty("--bubble-x", bubblePos.x + "px");
        bubbleEl.style.setProperty("--bubble-y", bubblePos.y + "px");
      };
      const bubbleTick = () => {
        bubbleRaf = null;
        if (!bubbleCard || !bubbleEl) return;
        const dx = bubbleTarget.x - bubblePos.x;
        const dy = bubbleTarget.y - bubblePos.y;
        if (reduced() || (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5)) {
          bubblePos.x = bubbleTarget.x;
          bubblePos.y = bubbleTarget.y;
        } else {
          bubblePos.x += dx * 0.24;
          bubblePos.y += dy * 0.24;
          bubbleRaf = requestAnimationFrame(bubbleTick);
        }
        bubbleRender();
      };
      const bubbleKick = () => {
        if (!bubbleRaf) bubbleRaf = requestAnimationFrame(bubbleTick);
      };
      track.querySelectorAll(".life-card").forEach((cardEl) => {
        const card = cardEl as HTMLElement;
        const bubble = card.querySelector(".life-bubble") as HTMLElement | null;
        if (!bubble) return;
        card.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "touch") return;
          bubbleCard = card;
          bubbleEl = bubble;
          lastClient = { x: e.clientX, y: e.clientY };
          bubbleAim(e.clientX, e.clientY);
          bubblePos.x = bubbleTarget.x;
          bubblePos.y = bubbleTarget.y;
          bubbleRender();
        });
        card.addEventListener("pointermove", (e) => {
          if (e.pointerType === "touch" || bubbleCard !== card) return;
          lastClient = { x: e.clientX, y: e.clientY };
          bubbleAim(e.clientX, e.clientY);
          bubbleKick();
        });
        card.addEventListener("pointerleave", () => {
          if (bubbleCard !== card) return;
          bubbleCard = null;
          bubbleEl = null;
          lastClient = null;
          if (bubbleRaf) cancelAnimationFrame(bubbleRaf);
          bubbleRaf = null;
        });
      });
      track.addEventListener(
        "scroll",
        () => {
          if (!bubbleCard || !lastClient) return;
          bubbleAim(lastClient.x, lastClient.y);
          bubblePos.x = bubbleTarget.x;
          bubblePos.y = bubbleTarget.y;
          bubbleRender();
        },
        { passive: true },
      );
    }

    // 3. Statistik hero menghitung naik saat halaman dibuka.
    if (!reduced()) {
      $$("[data-count]").forEach((el) => {
        const target = parseFloat(el.getAttribute("data-count") || "0");
        const isK = el.getAttribute("data-format") === "k";
        let start: number | null = null;
        const dur = 1500;
        const frame = (t: number) => {
          if (start === null) start = t;
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = isK ? val.toFixed(1).replace(".", ",") + "K" : String(Math.round(val));
          if (p < 1) rafs.current.push(requestAnimationFrame(frame));
        };
        rafs.current.push(requestAnimationFrame(frame));
      });
    }

    // 4. Video profil sekolah di section Tentang.
    const box = $("#profileVideo") as HTMLElement | null;
    if (box) {
      const slides = Array.from(box.querySelectorAll(".pv-slide"));
      const segs = Array.from(box.querySelectorAll(".pv-seg"));
      const fills = segs.map((seg) => seg.querySelector(".pv-seg-fill") as HTMLElement | null);
      const caption = $("#pvCaption") as HTMLElement | null;
      const capTitle = $("#pvCapTitle") as HTMLElement | null;
      const capSub = $("#pvCapSub") as HTMLElement | null;
      const timeEl = $("#pvTime");
      const toggle = $("#pvToggle") as HTMLElement | null;
      const playBtn = $("#pvPlay") as HTMLElement | null;
      const DUR = 3500;
      let idx = 0;
      let elapsed = 0;
      let playing = false;
      let userPaused = false;
      let raf: number | null = null;
      let lastTs: number | null = null;
      const fmt = (ms: number) => {
        const s = Math.floor(ms / 1000);
        return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
      };
      const render = () => {
        slides.forEach((slide, i) => slide.classList.toggle("is-active", i === idx));
        fills.forEach((fill, i) => {
          if (fill) fill.style.width = i < idx ? "100%" : i === idx ? (elapsed / DUR) * 100 + "%" : "0";
        });
        segs.forEach((seg, i) => {
          if (i === idx) seg.setAttribute("aria-current", "true");
          else seg.removeAttribute("aria-current");
        });
        if (timeEl) timeEl.textContent = fmt(idx * DUR + elapsed) + " / " + fmt(slides.length * DUR);
      };
      const setCaption = () => {
        if (!caption || !capTitle || !capSub) return;
        capTitle.textContent = slides[idx].getAttribute("data-title") || "";
        capSub.textContent = slides[idx].getAttribute("data-sub") || "";
        caption.classList.remove("is-swap");
        void caption.offsetWidth;
        caption.classList.add("is-swap");
      };
      const goTo = (i: number) => {
        idx = ((i % slides.length) + slides.length) % slides.length;
        elapsed = 0;
        setCaption();
        render();
      };
      const tick = (ts: number) => {
        if (!playing) return;
        if (lastTs === null) lastTs = ts;
        elapsed += ts - lastTs;
        lastTs = ts;
        if (elapsed >= DUR) goTo(idx + 1);
        else render();
        raf = requestAnimationFrame(tick);
      };
      const setPlaying = (on: boolean) => {
        playing = on;
        box.classList.toggle("is-playing", on);
        const label = on ? "Jeda video profil sekolah" : "Putar video profil sekolah";
        if (toggle) {
          toggle.setAttribute("aria-label", label);
          toggle.setAttribute("aria-pressed", String(on));
        }
        if (playBtn) playBtn.setAttribute("aria-label", label);
        if (on) {
          lastTs = null;
          if (raf) cancelAnimationFrame(raf);
          raf = requestAnimationFrame(tick);
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = null;
        }
      };
      const userToggle = () => {
        userPaused = playing;
        setPlaying(!playing);
      };
      box.addEventListener("click", userToggle);
      if (toggle) {
        toggle.addEventListener("click", (e) => {
          e.stopPropagation();
          userToggle();
        });
      }
      segs.forEach((seg, i) => {
        seg.addEventListener("click", (e) => {
          e.stopPropagation();
          goTo(i);
          userPaused = false;
          if (!playing) setPlaying(true);
        });
      });
      const onVis = () => {
        if (document.hidden && playing) setPlaying(false);
      };
      document.addEventListener("visibilitychange", onVis);
      render();
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                if (!reduced() && !userPaused && !playing) setPlaying(true);
              } else if (playing) {
                setPlaying(false);
              }
            });
          },
          { threshold: 0.35 },
        );
        io.observe(box);
      }
      const num = document.querySelector("[data-count-view]");
      if (num && !reduced() && "IntersectionObserver" in window) {
        const target = parseFloat(num.getAttribute("data-count-view") || "0");
        let counted = false;
        const ioNum = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting || counted) return;
              counted = true;
              ioNum.disconnect();
              let start: number | null = null;
              const frame = (t: number) => {
                if (start === null) start = t;
                const p = Math.min((t - start) / 1300, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                num.textContent = (target * eased).toFixed(1).replace(".", ",") + "K+";
                if (p < 1) requestAnimationFrame(frame);
              };
              requestAnimationFrame(frame);
            });
          },
          { threshold: 0.6 },
        );
        ioNum.observe(num);
      }
    }

    // 5. Saringan Guru / Staff.
    const filterBtns = $$(".ap-filter button");
    const people = $$(".ap-person");
    if (filterBtns.length && people.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const f = btn.getAttribute("data-filter");
          filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
          people.forEach((person) => {
            const show = f === "semua" || person.getAttribute("data-group") === f;
            (person as HTMLElement).hidden = !show;
            person.classList.remove("is-in");
            if (show) {
              void (person as HTMLElement).offsetWidth;
              person.classList.add("is-in");
            }
          });
        });
      });
    }

    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      rafs.current.forEach((r) => cancelAnimationFrame(r));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
