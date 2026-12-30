"use client";

import { useEffect, useRef } from "react";
import { geoDistance, geoOrthographic, geoPath } from "d3-geo";
import { mesh } from "topojson-client";
import world from "world-atlas/countries-110m.json";
import { MONTREAL_COORDS } from "@/lib/geo";

const MONTREAL = [MONTREAL_COORDS.lng, MONTREAL_COORDS.lat];
// Faces Montreal, tilted a little south so the point sits in the visible top half.
const HOME = [-MONTREAL[0], -24];
const SWAY = 22;
const SWAY_PERIOD = 26;

// One merged set of borders draws faster than every country on its own.
const borders = mesh(world, world.objects.countries);
const sphere = { type: "Sphere" };

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Wireframe globe that sways gently around Montreal and can be dragged. */
export default function Globe({ label, city }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const tagRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const tag = tagRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !tag || !ctx) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const projection = geoOrthographic().clipAngle(90).precision(0.6);
    const path = geoPath(projection, ctx);
    const rotation = [...HOME];
    let size = 0;
    let dpr = 1;
    let frame = 0;
    let visible = false;
    let last = 0;
    let phase = 0;
    let drag = null;
    let idleSince = 0;
    let offset = [0, 0];

    const draw = () => {
      if (!size) return;
      projection.rotate(rotation);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      ctx.beginPath();
      path(borders);
      ctx.strokeStyle = "rgba(232, 217, 160, 0.62)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.beginPath();
      path(sphere);
      ctx.strokeStyle = "rgba(200, 169, 81, 0.8)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      const centre = [-rotation[0], -rotation[1]];
      const front = geoDistance(MONTREAL, centre) < Math.PI / 2 - 0.04;
      if (front) {
        const [x, y] = projection(MONTREAL);
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(200, 169, 81, 0.22)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#E8D9A0";
        ctx.fill();
        ctx.strokeStyle = "#0A1C15";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const tagW = tag.offsetWidth;
        const left = clamp(x + 14 + tagW > size ? x - 14 - tagW : x + 14, 0, Math.max(0, size - tagW));
        tag.style.transform = `translate(${left.toFixed(1)}px, ${(y - tag.offsetHeight / 2).toFixed(1)}px)`;
      }
      tag.dataset.shown = front ? "true" : "false";
    };

    const resize = () => {
      size = root.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      projection.translate([size / 2, size / 2]).scale(size / 2 - 2);
      draw();
    };

    const tick = (now) => {
      frame = 0;
      if (!visible || still) return;
      // About 30 frames a second is plenty for a slow sway.
      if (now - last >= 32) {
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        if (!drag) {
          phase += dt;
          if (now - idleSince > 1500) {
            const ease = 1 - Math.exp(-dt * 1.2);
            offset = [offset[0] * (1 - ease), offset[1] * (1 - ease)];
          }
          const sway = Math.sin((phase / SWAY_PERIOD) * Math.PI * 2) * SWAY;
          rotation[0] = HOME[0] + sway + offset[0];
          rotation[1] = clamp(HOME[1] + offset[1], -80, 80);
          draw();
        }
      }
      frame = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame && visible && !still) {
        last = performance.now();
        frame = window.requestAnimationFrame(tick);
      }
    };

    const onDown = (e) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === "touch" };
      canvas.setPointerCapture(e.pointerId);
      root.dataset.dragging = "true";
      // Keeps the text around the globe from being selected during the drag.
      document.documentElement.dataset.globeDrag = "true";
    };
    const onMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.touch && e.buttons === 0) {
        onUp(e);
        return;
      }
      const k = 180 / Math.max(size, 1);
      const dx = (e.clientX - drag.x) * k;
      const dy = drag.touch ? 0 : (e.clientY - drag.y) * k;
      drag.x = e.clientX;
      drag.y = e.clientY;
      offset = [offset[0] + dx, clamp(offset[1] - dy, -50, 50)];
      rotation[0] += dx;
      rotation[1] = clamp(rotation[1] - dy, -80, 80);
      draw();
    };
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      idleSince = performance.now();
      // Come back the short way round.
      offset[0] = ((((offset[0] + 180) % 360) + 360) % 360) - 180;
      delete root.dataset.dragging;
      delete document.documentElement.dataset.globeDrag;
    };
    const onBlur = () => {
      if (drag) onUp({ pointerId: drag.id });
    };

    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("blur", onBlur);
    canvas.addEventListener("lostpointercapture", onUp);

    const sizer = new ResizeObserver(resize);
    sizer.observe(root);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    watcher.observe(root);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      sizer.disconnect();
      watcher.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onBlur);
      delete document.documentElement.dataset.globeDrag;
      canvas.removeEventListener("lostpointercapture", onUp);
    };
  }, []);

  return (
    <div ref={rootRef} className="globe" role="img" aria-label={label}>
      <canvas ref={canvasRef} className="globe-canvas" />
      <span ref={tagRef} className="globe-tag" data-shown="false" aria-hidden="true">
        {city}
      </span>
    </div>
  );
}
