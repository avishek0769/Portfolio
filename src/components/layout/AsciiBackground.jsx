import { useEffect, useRef } from "react";
import {
    background,
    cascade,
    caustics,
    constellation,
    contour,
    drift,
    estuary,
    fluid,
    halo,
    interference,
    mesh,
    ripple,
    shockwave,
    swell,
} from "asciify-engine/kit";

const presets = {
    cascade,
    caustics,
    constellation,
    contour,
    drift,
    estuary,
    fluid,
    halo,
    interference,
    mesh,
    ripple,
    shockwave,
    swell,
};

// Swap the active line with one alternative to preview that background.
// const activePreset = presets.cascade;
// const activePreset = presets.drift;
// const activePreset = presets.swell;
// const activePreset = presets.contour;
// const activePreset = presets.halo;
// const activePreset = presets.ripple;
// const activePreset = presets.mesh;
// const activePreset = presets.interference;
// const activePreset = presets.constellation;
// const activePreset = presets.shockwave;

const activePreset = presets.estuary;
// const activePreset = presets.fluid;
// const activePreset = presets.caustics;

export default function AsciiBackground() {
    const hostRef = useRef(null);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return undefined;

        const field = background(host, {
            preset: activePreset,
            charset: " .:-=+*#%@",
            palette: { light: "#8f8d86", dark: "#8f8d86" },
            speed: 0.4,
            cellSize: 11,
            opacity: 0.8,
            mark: "glyph",
            cursor: true,
            tap: activePreset === presets.shockwave ? "ring" : undefined,
            dither: 0,
        });

        if (!field.supported) {
            console.warn("Asciify backgrounds require WebGL2; the page content remains available without it.");
        }

        // The renderer sits behind the page, so forward real pointer input to its host.
        // Synthetic events do not bubble, keeping page controls' native events untouched.
        const forwardPointer = (event) => {
            host.dispatchEvent(
                new PointerEvent(event.type, {
                    pointerId: event.pointerId,
                    pointerType: event.pointerType,
                    isPrimary: event.isPrimary,
                    clientX: event.clientX,
                    clientY: event.clientY,
                    button: event.button,
                    buttons: event.buttons,
                }),
            );
        };
        const forwardPointerLeave = (event) => {
            if (event.relatedTarget === null) {
                host.dispatchEvent(
                    new PointerEvent("pointerleave", {
                        pointerId: event.pointerId,
                        pointerType: event.pointerType,
                        clientX: event.clientX,
                        clientY: event.clientY,
                    }),
                );
            }
        };

        window.addEventListener("pointermove", forwardPointer, { capture: true, passive: true });
        window.addEventListener("pointerdown", forwardPointer, { capture: true });
        window.addEventListener("pointerout", forwardPointerLeave, { capture: true });

        return () => {
            window.removeEventListener("pointermove", forwardPointer, true);
            window.removeEventListener("pointerdown", forwardPointer, true);
            window.removeEventListener("pointerout", forwardPointerLeave, true);
            field.destroy();
        };
    }, []);

    return <div ref={hostRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
}
