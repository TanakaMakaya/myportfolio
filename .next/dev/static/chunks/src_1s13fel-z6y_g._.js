(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/components/CountUp.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CountUp",
    ()=>CountUp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CountUp({ value }) {
    _s();
    const m = value.match(/^(\d+)(.*)$/);
    const target = m ? parseInt(m[1], 10) : 0;
    const suffix = m ? m[2] : "";
    const [n, setN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(target);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const armed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "CountUp.useLayoutEffect": ()=>{
            if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            armed.current = true;
            setN(0);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["CountUp.useLayoutEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CountUp.useEffect": ()=>{
            const el = ref.current;
            if (!el || !armed.current) return;
            let raf = 0;
            const io = new IntersectionObserver({
                "CountUp.useEffect": ([e])=>{
                    if (!e.isIntersecting) return;
                    io.disconnect();
                    const start = performance.now();
                    const dur = 1100;
                    const tick = {
                        "CountUp.useEffect.tick": (t)=>{
                            const k = Math.min((t - start) / dur, 1);
                            setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
                            if (k < 1) raf = requestAnimationFrame(tick);
                        }
                    }["CountUp.useEffect.tick"];
                    raf = requestAnimationFrame(tick);
                }
            }["CountUp.useEffect"]);
            io.observe(el);
            return ({
                "CountUp.useEffect": ()=>{
                    io.disconnect();
                    cancelAnimationFrame(raf);
                }
            })["CountUp.useEffect"];
        }
    }["CountUp.useEffect"], [
        target
    ]);
    if (!m) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: value
    }, void 0, false, {
        fileName: "[project]/src/components/CountUp.tsx",
        lineNumber: 44,
        columnNumber: 18
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: ref,
        children: [
            n,
            suffix
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CountUp.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_s(CountUp, "s5u9pQk4LFoano12KEGU2osXdTw=");
_c = CountUp;
var _c;
__turbopack_context__.k.register(_c, "CountUp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/Reveal.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Reveal",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function Reveal({ children, as: Tag = "div", className = "", delay = 0, variant = "up" }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Reveal.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            if (!("IntersectionObserver" in window)) {
                el.classList.add("in");
                return;
            }
            const io = new IntersectionObserver({
                "Reveal.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        el.classList.add("in");
                        io.disconnect();
                    }
                }
            }["Reveal.useEffect"], {
                rootMargin: "0px 0px -8% 0px",
                threshold: 0.05
            });
            io.observe(el);
            return ({
                "Reveal.useEffect": ()=>io.disconnect()
            })["Reveal.useEffect"];
        }
    }["Reveal.useEffect"], []);
    const style = {
        "--d": `${delay}ms`
    };
    if (variant === "mask") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
            ref: ref,
            className: `reveal-mask ${className}`,
            style: style,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "reveal-mask-inner",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/Reveal.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/Reveal.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        ref: ref,
        className: `reveal ${className}`,
        style: style,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/Reveal.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_s(Reveal, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = Reveal;
var _c;
__turbopack_context__.k.register(_c, "Reveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/SiteNav.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SiteNav",
    ()=>SiteNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ThemeToggle.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const links = [
    {
        href: "/#work",
        label: "Work"
    },
    {
        href: "/#about",
        label: "About"
    },
    {
        href: "/#toolkit",
        label: "Toolkit"
    },
    {
        href: "/#contact",
        label: "Contact"
    }
];
function SiteNav({ dock = false }) {
    _s();
    const [docked, setDocked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SiteNav.useEffect": ()=>{
            if (!dock) return;
            const onScroll = {
                "SiteNav.useEffect.onScroll": ()=>setDocked(window.scrollY > window.innerHeight * 0.7)
            }["SiteNav.useEffect.onScroll"];
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "SiteNav.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["SiteNav.useEffect"];
        }
    }["SiteNav.useEffect"], [
        dock
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `site-nav ${docked ? "is-docked" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8 ${docked ? "m-3 rounded-full border border-line bg-bg/90 backdrop-blur md:mx-auto" : "bg-bg/80 backdrop-blur"}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: "display text-xl",
                    "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].name}, home`,
                    children: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["profile"].initials,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-accent",
                            children: "."
                        }, void 0, false, {
                            fileName: "[project]/src/components/SiteNav.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/SiteNav.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": "Main",
                    className: "flex items-center gap-1 sm:gap-3",
                    children: [
                        links.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: l.href,
                                className: "rounded-full px-2.5 py-2 text-sm font-medium text-muted transition-colors hover:text-ink sm:px-3 sm:text-base",
                                children: l.label
                            }, l.href, false, {
                                fileName: "[project]/src/components/SiteNav.tsx",
                                lineNumber: 41,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ThemeToggle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                            fileName: "[project]/src/components/SiteNav.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/SiteNav.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/SiteNav.tsx",
            lineNumber: 28,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/SiteNav.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(SiteNav, "pejZhNtXVp4oJ3RW/HQQ9o0+k30=");
_c = SiteNav;
var _c;
__turbopack_context__.k.register(_c, "SiteNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ThemeToggle.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function ThemeToggle() {
    _s();
    const [sweeping, setSweeping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    function toggle() {
        if (sweeping) return;
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const apply = ()=>{
            root.dataset.theme = next;
            try {
                localStorage.setItem("theme", next);
            } catch  {}
        };
        if (reduce) {
            apply();
            return;
        }
        setSweeping(true);
        window.setTimeout(apply, 430);
        window.setTimeout(()=>setSweeping(false), 950);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: toggle,
                "aria-label": "Switch between light and dark theme",
                className: "grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent-ink",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    width: "18",
                    height: "18",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "12",
                            cy: "12",
                            r: "4.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ThemeToggle.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ThemeToggle.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ThemeToggle.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ThemeToggle.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            sweeping && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "theme-sweep",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/ThemeToggle.tsx",
                lineNumber: 41,
                columnNumber: 20
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ThemeToggle.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(ThemeToggle, "TzJuVtJpuu63MrJm+PPakGGRf1Y=");
_c = ThemeToggle;
var _c;
__turbopack_context__.k.register(_c, "ThemeToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/WorkSlideshow.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "WorkSlideshow",
    ()=>WorkSlideshow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/content.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function WorkSlideshow() {
    _s();
    const [i, setI] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const n = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featured"].length;
    const p = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featured"][i];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WorkSlideshow.useEffect": ()=>{
            if (paused) return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = window.setInterval({
                "WorkSlideshow.useEffect.id": ()=>setI({
                        "WorkSlideshow.useEffect.id": (v)=>(v + 1) % n
                    }["WorkSlideshow.useEffect.id"])
            }["WorkSlideshow.useEffect.id"], 7000);
            return ({
                "WorkSlideshow.useEffect": ()=>window.clearInterval(id)
            })["WorkSlideshow.useEffect"];
        }
    }["WorkSlideshow.useEffect"], [
        paused,
        n
    ]);
    const go = (d)=>setI((v)=>(v + d + n) % n);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onMouseEnter: ()=>setPaused(true),
        onMouseLeave: ()=>setPaused(false),
        onFocus: ()=>setPaused(true),
        onBlur: ()=>setPaused(false),
        role: "region",
        "aria-roledescription": "carousel",
        "aria-label": "Featured projects",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid gap-8 md:grid-cols-12 md:gap-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: `/projects/${p.slug}`,
                    className: "group relative block aspect-video overflow-hidden rounded-2xl border border-line bg-surface md:col-span-7",
                    "aria-label": `Read the ${p.name} case study`,
                    children: p.image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        src: p.image.src,
                        alt: p.image.alt,
                        fill: true,
                        sizes: "(min-width: 1152px) 640px, 100vw",
                        className: "slide-in object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    }, p.slug, false, {
                        fileName: "[project]/src/components/WorkSlideshow.tsx",
                        lineNumber: 40,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full flex-col justify-end p-6 md:p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "display text-4xl md:text-6xl",
                                children: p.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/WorkSlideshow.tsx",
                                lineNumber: 50,
                                columnNumber: 15
                            }, this),
                            p.note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 max-w-[40ch] text-muted",
                                children: p.note
                            }, void 0, false, {
                                fileName: "[project]/src/components/WorkSlideshow.tsx",
                                lineNumber: 51,
                                columnNumber: 26
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WorkSlideshow.tsx",
                        lineNumber: 49,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "slide-in flex flex-col md:col-span-5",
                    "aria-live": "polite",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "label text-accent-ink",
                            children: [
                                p.year,
                                p.status
                            ].filter(Boolean).join(" · ")
                        }, void 0, false, {
                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "display mt-3 text-5xl md:text-6xl",
                            children: p.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-4 max-w-[46ch] text-muted",
                            children: p.summary
                        }, void 0, false, {
                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        p.stack.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "mt-5 flex flex-wrap gap-2",
                            children: p.stack.slice(0, 6).map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "rounded-full border border-line px-3 py-1 text-sm",
                                    children: s
                                }, s, false, {
                                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                                    lineNumber: 65,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 flex flex-wrap gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/projects/${p.slug}`,
                                    className: "rounded-full bg-accent px-5 py-2.5 font-semibold text-[#111]",
                                    children: "Read the case study"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this),
                                p.live && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: p.live.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "rounded-full border border-line px-5 py-2.5 font-semibold hover:border-accent",
                                    children: p.live.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                                    lineNumber: 76,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-auto flex items-center gap-3 pt-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>go(-1),
                                    "aria-label": "Previous project",
                                    className: "grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "‹"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/WorkSlideshow.tsx",
                                        lineNumber: 84,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                                    lineNumber: 83,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>go(1),
                                    "aria-label": "Next project",
                                    className: "grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "›"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/WorkSlideshow.tsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-2 flex gap-2",
                                    role: "group",
                                    "aria-label": "Choose a project",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["featured"].map((f, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setI(idx),
                                            "aria-label": `Show ${f.name}`,
                                            "aria-current": idx === i,
                                            className: `h-2 rounded-full transition-all ${idx === i ? "w-8 bg-accent" : "w-2 bg-line hover:bg-muted"}`
                                        }, f.slug, false, {
                                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                                            lineNumber: 91,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/WorkSlideshow.tsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this)
                    ]
                }, p.slug, true, {
                    fileName: "[project]/src/components/WorkSlideshow.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/WorkSlideshow.tsx",
            lineNumber: 33,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/WorkSlideshow.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_s(WorkSlideshow, "nbWFKblfJciz948P07FOvOcupYM=");
_c = WorkSlideshow;
var _c;
__turbopack_context__.k.register(_c, "WorkSlideshow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/content.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/**
 * All site content lives here. Edit this file, not the components.
 * Everything below comes from Tanaka's Notion portfolio, his GitHub, and the
 * DriveBase login page. Nothing is invented. Add more only when it is true.
 */ __turbopack_context__.s([
    "aboutStats",
    ()=>aboutStats,
    "alsoWorkedWith",
    ()=>alsoWorkedWith,
    "certifications",
    ()=>certifications,
    "education",
    ()=>education,
    "experience",
    ()=>experience,
    "featured",
    ()=>featured,
    "heroTiles",
    ()=>heroTiles,
    "marqueeItems",
    ()=>marqueeItems,
    "moreWork",
    ()=>moreWork,
    "profile",
    ()=>profile,
    "skillGroups",
    ()=>skillGroups,
    "timeline",
    ()=>timeline
]);
const profile = {
    name: "Tanaka Makaya",
    firstName: "Tanaka",
    lastName: "Makaya",
    initials: "TM",
    role: "Full-stack developer",
    location: "South Africa",
    timezone: "SAST, UTC+2",
    email: "tk.kayas44@gmail.com",
    github: "https://github.com/TanakaMakaya",
    linkedin: "https://linkedin.com/in/tanaka-makaya-bb5b0b127/",
    // The CV lives in /public. Replace the PDF there to update it.
    cvUrl: "/Tanaka-Makaya-CV.pdf",
    // From the CV. Empty hides it.
    yearsExperience: "4+ years",
    description: "Full-stack developer and team lead with 4+ years of experience in Angular, TypeScript, Python, Django and Next.js. Open to remote roles worldwide."
};
const featured = [
    {
        slug: "drivebase",
        name: "DriveBase",
        year: "Now",
        status: "In active development",
        role: "Full-stack developer",
        summary: "Fleet management for companies. Track costs, documents and drivers for a whole fleet in one place, with an app that keeps working offline and syncs when the connection returns.",
        overview: "A company signs up, then manages its fleet from one dashboard: costs, documents and drivers. The app keeps working without a connection and syncs when the user is back online.",
        built: [
            "Frontend in Angular and TypeScript, backend in Django and Python.",
            "Company accounts with email and password sign-in, plus Google sign-in.",
            "Tracking for fleet costs, documents and drivers.",
            "Offline use that syncs when the connection returns.",
            "Frontend hosted on Cloudflare Workers."
        ],
        stack: [
            "Angular",
            "TypeScript",
            "Django",
            "Python",
            "Cloudflare Workers"
        ],
        live: {
            label: "Open the live app",
            href: "https://drivebase.tk-kayas44.workers.dev/login"
        },
        code: {
            label: "View the code",
            href: "https://github.com/TanakaMakaya/driveBase"
        },
        image: {
            src: "/projects/drivebase.png",
            alt: "The DriveBase sign-in screen on a dark background with the headline Every truck. Every service. One place.",
            width: 1200,
            height: 675
        }
    },
    {
        slug: "autocare",
        name: "Autocare",
        status: "Mobile app",
        role: "Developer",
        summary: "A mobile app for vehicle owners and fleet managers to log services and track maintenance, repairs, costs, documents and renewal dates.",
        overview: "Autocare keeps a vehicle's whole service history in one place. The first screen invites you to log oil changes, brakes, tyres and repairs, and you can sign in or create an account from there.",
        built: [
            "A mobile app built with Angular and Django.",
            "Sign-in and account creation.",
            "Logging for oil changes, brakes, tyres and repairs.",
            "Tracking for service history, costs, documents and renewal dates."
        ],
        stack: [
            "Angular",
            "Django"
        ],
        code: {
            label: "View the code",
            href: "https://github.com/TanakaMakaya/Autocare"
        },
        image: {
            src: "/projects/autocare.jpg",
            alt: "The Autocare mobile app welcome screen over a dark photo of a car, with the headline Track every service and Sign in and Create Account buttons.",
            width: 1280,
            height: 720
        }
    },
    {
        slug: "to-nations-tours",
        name: "To Nations Tours",
        year: "October 2025",
        status: "Live, maintained by me",
        role: "Designer and developer, end to end",
        summary: "A tourism website for journeys across South Africa, Zimbabwe, Botswana, Lesotho and Eswatini, with online booking and enquiries.",
        overview: "I designed and built the whole site, from concept to deployment, and I keep it updated. Visitors browse destinations and journeys, read the Travel Journal, and send a booking enquiry that reaches the business by email.",
        built: [
            "Responsive interface in Next.js, TypeScript and Tailwind CSS.",
            "Destination and journey pages for five countries.",
            "Booking and enquiry system with email notifications through Resend.",
            "Payload, a headless CMS, for managing site content.",
            "A Travel Journal for destination guides and travel tips, written for search.",
            "Image optimisation, lazy loading and Vercel Speed Insights.",
            "Custom domain, DNS records, SSL and deployment on Vercel."
        ],
        stack: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Payload CMS",
            "Resend",
            "Cloudinary",
            "Vercel",
            "Figma"
        ],
        live: {
            label: "Visit the site",
            href: "https://www.tonationstours.com"
        },
        code: {
            label: "View the code",
            href: "https://github.com/TanakaMakaya/to-nations-tours"
        },
        image: {
            src: "/projects/to-nations-tours.jpg",
            alt: "The To Nations Tours home page: a waterfall gorge behind the headline Explore Southern Africa Like Never Before.",
            width: 1456,
            height: 840
        }
    },
    {
        slug: "external-peace-funerals",
        name: "External Peace Funerals",
        year: "August 2025",
        status: "Offline for now, returning soon",
        role: "Designer and developer, end to end",
        summary: "A website for a funeral services business, designed and built from scratch, including hosting and deployment.",
        overview: "I designed and built the full website, set up the hosting and deployment, and maintain it. It is offline for now while hosting is renewed, and it will be back.",
        built: [
            "Designed the layout and branding in Figma.",
            "Built the full site in WordPress with Elementor.",
            "Set up hosting and deployment, and maintain the site."
        ],
        stack: [
            "WordPress",
            "Elementor",
            "Figma"
        ],
        note: "This site is offline while hosting is renewed. It will return, and I will add a screenshot and the link then."
    },
    {
        slug: "creative-garden-shaper",
        name: "Creative Garden Shaper",
        year: "May 2025",
        status: "Live, handed over to the client",
        role: "Designer and developer, end to end",
        summary: "A WordPress website for a garden services business, with a clean, modern homepage focused on visual branding.",
        overview: "I designed and built the site from scratch in WordPress and delivered a homepage built around the brand. I handed the finished project over to the client. The homepage design is my original work, and the client has since changed other sections.",
        built: [
            "Designed the layout and visual branding in Figma.",
            "Built the site from scratch in WordPress with Elementor.",
            "Delivered a clean, modern homepage focused on visual branding.",
            "Handed the finished site over to the client."
        ],
        stack: [
            "WordPress",
            "Elementor",
            "Figma"
        ],
        live: {
            label: "Visit the site",
            href: "https://creativegardenshaper.co.za"
        },
        image: {
            src: "/projects/creative-garden-shaper.jpg",
            alt: "The Creative Garden Shaper home page: gardeners working beside a truck, with the headline We help you improve your garden's appearance.",
            width: 1280,
            height: 720
        }
    }
];
const heroTiles = [
    {
        src: "/projects/hero-tours.jpg",
        alt: "To Nations Tours home page with a waterfall gorge and the headline Explore Southern Africa."
    },
    {
        src: "/projects/hero-drivebase.jpg",
        alt: "DriveBase sign-in screen with the DriveBase logo and the headline Every truck. Every service. One place."
    },
    {
        src: "/projects/hero-autocare.jpg",
        alt: "Autocare mobile app welcome screen with the headline Track every service."
    }
];
const marqueeItems = [
    "Next.js",
    "React",
    "Angular",
    "TypeScript",
    "Tailwind CSS",
    "Django",
    "Python",
    "Payload CMS",
    "Figma",
    "WordPress",
    "Vercel",
    "Cloudflare",
    "Git"
];
const moreWork = [
    {
        title: "More software",
        rows: [
            {
                name: "Autograder dashboard",
                text: "Internal grading dashboard for educators and learners. I work on the frontend.",
                stack: "React, Tailwind CSS, Python",
                note: "Private repository. I'm happy to walk through it in an interview."
            },
            {
                name: "Code-Autograder",
                text: "The first version of the autograder.",
                stack: "Python",
                href: "https://github.com/TanakaMakaya/Code-Autograder"
            },
            {
                name: "taskApp",
                text: "A task management app.",
                stack: "TypeScript",
                href: "https://github.com/TanakaMakaya/taskApp"
            },
            {
                name: "Tempo Music School",
                text: "A website for a music school.",
                stack: "TypeScript",
                href: "https://github.com/TanakaMakaya/Tempo-Music-school"
            }
        ]
    },
    {
        title: "Client websites",
        rows: [
            {
                name: "Graphic Island",
                text: "Designed the homepage layout and branding, working with the wider site team.",
                stack: "Figma, Photoshop, WordPress"
            }
        ]
    },
    {
        title: "Design",
        rows: [
            {
                name: "Trustrade",
                text: "Wireframes for a marketplace that connects verified wholesalers with buyers.",
                stack: "Figma"
            },
            {
                name: "LocalConnect SA",
                text: "Mobile app screens and a clickable prototype for finding local businesses.",
                stack: "Figma"
            }
        ]
    }
];
const aboutStats = [
    {
        value: "4+",
        label: "Years in web development"
    },
    {
        value: "3",
        label: "Sites built end to end"
    },
    {
        value: "2",
        label: "Apps in progress"
    }
];
const skillGroups = [
    {
        title: "Front end",
        rows: [
            {
                skill: "Angular",
                usedIn: "DriveBase, Autocare, Juuro"
            },
            {
                skill: "Next.js",
                usedIn: "To Nations Tours"
            },
            {
                skill: "React",
                usedIn: "Autograder dashboard at Shaper"
            },
            {
                skill: "TypeScript",
                usedIn: "DriveBase, To Nations Tours"
            },
            {
                skill: "Tailwind CSS",
                usedIn: "To Nations Tours, Autograder dashboard"
            }
        ]
    },
    {
        title: "Back end and data",
        rows: [
            {
                skill: "Django and Python",
                usedIn: "DriveBase, Autocare"
            },
            {
                skill: "Payload CMS",
                usedIn: "To Nations Tours"
            },
            {
                skill: "PostgreSQL, Supabase"
            },
            {
                skill: "Java, Spring Boot"
            }
        ]
    },
    {
        title: "Cloud and shipping",
        rows: [
            {
                skill: "AWS: S3, EC2, IAM, CloudFormation",
                usedIn: "Certified, Cloud Practitioner 2024"
            },
            {
                skill: "Vercel",
                usedIn: "To Nations Tours"
            },
            {
                skill: "Cloudflare Workers",
                usedIn: "DriveBase"
            },
            {
                skill: "Git and GitHub",
                usedIn: "All projects"
            }
        ]
    },
    {
        title: "Design and CMS",
        rows: [
            {
                skill: "Figma",
                usedIn: "Client sites, Trustrade, LocalConnect SA"
            },
            {
                skill: "WordPress, Elementor, WooCommerce",
                usedIn: "Client sites, Juuro"
            },
            {
                skill: "Photoshop, Webflow"
            }
        ]
    },
    {
        title: "Leading and teaching",
        rows: [
            {
                skill: "Mentoring and technical training",
                usedIn: "Shaper"
            },
            {
                skill: "Agile and Scrum",
                usedIn: "Shaper"
            },
            {
                skill: "Code review",
                usedIn: "Shaper"
            }
        ]
    }
];
const alsoWorkedWith = "Express, Netlify and Render, plus IT support work: hardware and software troubleshooting and system setup.";
const timeline = [
    {
        period: "May 2025",
        title: "Creative Garden Shaper",
        text: "WordPress site for a garden services business.",
        slug: "creative-garden-shaper"
    },
    {
        period: "August 2025",
        title: "External Peace Funerals",
        text: "WordPress site for a funeral services business.",
        slug: "external-peace-funerals"
    },
    {
        period: "October 2025",
        title: "To Nations Tours",
        text: "Next.js and Payload CMS tourism site.",
        slug: "to-nations-tours"
    },
    {
        period: "Now",
        title: "DriveBase",
        text: "Fleet management app in Angular and Django.",
        slug: "drivebase"
    }
];
const experience = [
    {
        role: "Full Stack Team Lead",
        company: "Shaper, Johannesburg",
        period: "April 2025 to now",
        points: [
            "Lead and mentor a team of junior developers through full stack projects and technical training.",
            "Teach weekly lessons in JavaScript, Angular, SQL, Git and GitHub, Figma and Java.",
            "Built an internal React autograder that evaluates trainee code submissions.",
            "Create and manage course content on the Moodle learning platform.",
            "Run code reviews and guide project planning with Agile practices."
        ]
    },
    {
        role: "Co-founder and Web Developer (part time)",
        company: "Juuro, Johannesburg",
        period: "2022 to 2026",
        points: [
            "Started the company with two other developers. I mainly built front ends and WordPress sites for clients.",
            "Built responsive web apps with HTML, CSS, JavaScript, TypeScript and Angular.",
            "Designed prototypes and wireframes in Figma and built them as front ends.",
            "Built and maintained WordPress ecommerce sites with Elementor and WooCommerce.",
            "Managed hosting, deployment and server setup for client projects."
        ]
    },
    {
        role: "Recruitment Administrator and Scrum Master",
        company: "Shaper, Johannesburg",
        period: "2022 to 2025",
        points: [
            "Ran recruitment and interview pipelines for full stack learnership programmes.",
            "Facilitated stand-ups, sprint planning and retrospectives."
        ]
    }
];
const education = [
    {
        title: "BSc, Computer Science",
        where: "University of the People",
        when: "In progress, expected 2027"
    },
    {
        title: "Associate Degree, Computer Science",
        where: "University of the People",
        when: "Completed 2025"
    },
    {
        title: "Backend Web Development",
        where: "ALX",
        when: "2025"
    },
    {
        title: "Cloud Computing",
        where: "ALX",
        when: "2024"
    }
];
const certifications = [
    {
        title: "AWS Cloud Practitioner",
        when: "2024"
    },
    {
        title: "Salesforce Associate",
        when: "2025"
    },
    {
        title: "LinkedIn Project Management Foundations",
        when: "2025"
    },
    {
        title: "Udemy Full Stack Developer",
        when: "2023"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_1s13fel-z6y_g._.js.map