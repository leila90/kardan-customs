"use client";

import {useEffect, useRef} from "react";
import {NETWORK_NODES, NETWORK_ROUTE_LABELS, NETWORK_VIEWBOX} from "./hero-network-layout";

const NETWORK_PATHS = [
    "M210 210 C258 199 295 217 329 230 C370 250 389 236 410 231 C461 204 497 184 555 190 C646 177 662 254 735 284 C787 306 811 308 841 352 C882 413 894 455 946 466",
    "M204 350 C286 332 325 373 354 394 C374 408 390 414 407 417 C455 428 471 468 505 475 C558 484 588 458 620 435 C666 404 702 415 744 420 C793 421 824 445 857 468 C887 481 925 470 946 466",
    "M204 525 C264 518 295 516 332 479 C358 453 381 427 407 417",
    "M204 525 C271 520 314 546 356 574 C390 595 407 621 442 622 C486 623 501 621 535 634 C579 650 597 663 632 666 C673 670 693 654 720 650 C776 651 809 622 834 585 C863 541 888 490 946 466",
    "M222 674 C295 689 347 649 386 630 C405 621 425 621 442 622",
    "M555 190 C497 175 467 174 410 231 C374 268 342 277 365 299 C396 322 431 323 469 347 C488 360 505 397 505 475",
    "M744 420 C697 392 641 353 587 347 C562 334 540 322 519 325 C478 325 459 336 469 347",
    "M505 475 C554 485 571 505 602 519 C654 540 697 552 746 534 C799 508 823 477 857 468 C894 461 923 469 946 466",
];

const EXCHANGE_PATHS = [
    "M1034 486 C1100 508 1172 522 1238 519 C1312 518 1374 490 1426 486 C1476 483 1503 508 1552 505",
    "M1552 505 C1543 501 1549 488 1534 482 C1500 462 1467 434 1430 406 C1377 365 1315 348 1240 348 C1168 347 1084 371 1030 412",
];

const OUTBOUND_START = 1450;
const OUTBOUND_DURATION = 1950;
const INBOUND_START = OUTBOUND_START + OUTBOUND_DURATION;
const INBOUND_DURATION = 2150;
const RETURN_ARRIVAL = INBOUND_START + INBOUND_DURATION;
const CYCLE_MS = RETURN_ARRIVAL + 700;

function smoothstep(value: number) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
}

function LightPath({d, exchange = false}: {d: string; exchange?: boolean}) {
    return (
        <g fill="none" strokeLinecap="round">
            <path
                d={d}
                stroke="var(--color-gold-highlight)"
                strokeWidth={exchange ? 17 : 10}
                filter="url(#network-soft-glow)"
            />
            <path
                d={d}
                stroke="var(--color-gold-light)"
                strokeWidth={exchange ? 4 : 2}
            />
            {exchange && <path d={d} stroke="var(--bright-snow)" strokeWidth="1.5" />}
        </g>
    );
}

function ExchangePulse({id, d}: {id: string; d: string}) {
    return (
        <g id={id} opacity="0">
            <defs>
                <path id={`${id}-route`} d={d} />
                <linearGradient id={`${id}-gradient`} gradientUnits="userSpaceOnUse" x1="0" x2="1">
                    <stop stopColor="white" stopOpacity="0" />
                    <stop offset=".38" stopColor="white" stopOpacity=".16" />
                    <stop offset=".76" stopColor="white" stopOpacity=".8" />
                    <stop offset=".87" stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1672" height="941">
                    <rect width="1672" height="941" fill={`url(#${id}-gradient)`} />
                </mask>
            </defs>
            <g mask={`url(#${id}-mask)`}><LightPath d={d} exchange /></g>
            <g id={`${id}-head`}>
                <circle r="23" fill="url(#network-halo)" />
                <circle r="5" fill="var(--bright-snow)" />
            </g>
        </g>
    );
}

function animateExchange(svg: SVGSVGElement, id: string, direction: 1 | -1) {
    const layer = svg.querySelector<SVGGElement>(`#${id}`);
    const route = svg.querySelector<SVGPathElement>(`#${id}-route`);
    const gradient = svg.querySelector<SVGLinearGradientElement>(`#${id}-gradient`);
    const head = svg.querySelector<SVGGElement>(`#${id}-head`);
    if (!layer || !route || !gradient || !head) return;

    const length = route.getTotalLength();

    return (progress: number) => {
        const opacity = smoothstep(progress / .12) * (1 - smoothstep((progress - 1) / .2));
        layer.setAttribute("opacity", String(opacity));
        if (!opacity) return;

        const point = route.getPointAtLength(Math.min(1, progress) * length);
        const tip = point.x + direction * (32 + 240 * Math.max(0, progress - 1));
        gradient.setAttribute("x1", String(tip - direction * 240));
        gradient.setAttribute("x2", String(tip));
        head.setAttribute("transform", `translate(${point.x} ${point.y})`);
        head.setAttribute("opacity", String(1 - smoothstep((progress - .97) / .11)));
    };
}

export default function HeroNetworkBackground() {
    const svgRef = useRef<SVGSVGElement>(null);
    const {width, height, top} = NETWORK_VIEWBOX;

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;

        const feed = svg.querySelector<SVGGElement>("#network-feed");
        const wave = svg.querySelector<SVGLinearGradientElement>("#network-feed-gradient");
        const customer = svg.querySelector<SVGGElement>("#network-customer");
        const ring = svg.querySelector<SVGCircleElement>("#network-customer-ring");
        const junction = svg.querySelector<SVGCircleElement>("#network-junction");
        const returnLight = svg.querySelector<SVGCircleElement>("#network-return-light");
        const outbound = animateExchange(svg, "network-outbound", 1);
        const inbound = animateExchange(svg, "network-inbound", -1);
        if (!feed || !wave || !customer || !ring || !junction || !returnLight || !outbound || !inbound) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let elapsed = 0;
        let last = 0;
        let animationFrame = 0;
        let inView = false;

        const frame = (now: number) => {
            if (last) elapsed += Math.min(now - last, 80);
            last = now;

            const time = elapsed % CYCLE_MS;
            const feedProgress = time / OUTBOUND_START;
            const feedOpacity = .83 * smoothstep(feedProgress / .14) * (1 - smoothstep((feedProgress - .9) / .1));
            feed.setAttribute("opacity", String(feedOpacity));
            if (feedOpacity > 0) {
                const crest = 180 + 820 * feedProgress;
                wave.setAttribute("x1", String(crest - 330));
                wave.setAttribute("x2", String(crest + 45));
            }

            outbound((time - OUTBOUND_START) / OUTBOUND_DURATION);
            inbound((time - INBOUND_START) / INBOUND_DURATION);

            const arrival = (time - INBOUND_START) / 650;
            customer.setAttribute("opacity", String(smoothstep((arrival + .08) / .17) * (1 - smoothstep(arrival))));
            ring.setAttribute("r", String(19 + 26 * smoothstep(arrival)));

            const departureGlow = smoothstep((time - OUTBOUND_START + 140) / 140) * (1 - smoothstep((time - OUTBOUND_START) / 380));
            const returnGlow = smoothstep((time - RETURN_ARRIVAL + 100) / 100) * (1 - smoothstep((time - RETURN_ARRIVAL) / 440));
            junction.setAttribute("opacity", String(.72 * departureGlow));
            returnLight.setAttribute("opacity", String(.72 * returnGlow));

            animationFrame = window.requestAnimationFrame(frame);
        };

        const syncAnimation = () => {
            if (inView && !document.hidden && !reduceMotion.matches) {
                if (!animationFrame) {
                    last = 0;
                    animationFrame = window.requestAnimationFrame(frame);
                }
                return;
            }

            window.cancelAnimationFrame(animationFrame);
            animationFrame = 0;
            if (reduceMotion.matches) {
                for (const layer of [feed, customer, junction, returnLight]) layer.setAttribute("opacity", "0");
                outbound(0);
                inbound(0);
            }
        };

        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            syncAnimation();
        });
        observer.observe(svg);
        reduceMotion.addEventListener("change", syncAnimation);
        document.addEventListener("visibilitychange", syncAnimation);

        return () => {
            window.cancelAnimationFrame(animationFrame);
            observer.disconnect();
            reduceMotion.removeEventListener("change", syncAnimation);
            document.removeEventListener("visibilitychange", syncAnimation);
        };
    }, []);

    return (
        <svg
            ref={svgRef}
            width={width}
            height={height}
            viewBox={`0 ${top} ${width} ${height}`}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <filter id="network-label-edges" filterUnits="userSpaceOnUse" x="0" y="0" width={width} height="941">
                    <feGaussianBlur stdDeviation="3" />
                </filter>
                <mask id="network-label-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={width} height="941">
                    <rect width={width} height="941" fill="white" />
                    <g filter="url(#network-label-edges)">
                        {[...NETWORK_NODES, ...NETWORK_ROUTE_LABELS].map(({id, bounds: [x, y, width, height]}) => (
                            <rect key={id} x={x} y={y} width={width} height={height} rx="10" fill="black" />
                        ))}
                    </g>
                </mask>
                <filter id="network-soft-glow" x="-35%" y="-70%" width="170%" height="240%">
                    <feGaussianBlur stdDeviation="7" />
                </filter>
                <radialGradient id="network-halo">
                    <stop stopColor="var(--bright-snow)" stopOpacity=".96" />
                    <stop offset=".28" stopColor="var(--color-gold-light)" stopOpacity=".76" />
                    <stop offset=".58" stopColor="var(--color-gold-highlight)" stopOpacity=".36" />
                    <stop offset="1" stopColor="var(--color-gold-highlight)" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="network-feed-gradient" gradientUnits="userSpaceOnUse" x1="0" x2="1">
                    <stop stopColor="white" stopOpacity="0" />
                    <stop offset=".62" stopColor="white" stopOpacity=".42" />
                    <stop offset=".88" stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id="network-feed-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1672" height="941">
                    <rect width="1672" height="941" fill="url(#network-feed-gradient)" />
                </mask>
            </defs>

            <image href="/images/hero/kardan-hero-transparent.webp" width={width} height="941" mask="url(#network-label-mask)" />
            <g id="network-feed" mask="url(#network-feed-mask)" opacity="0">
                {NETWORK_PATHS.map((d) => <LightPath key={d} d={d} />)}
            </g>
            <ExchangePulse id="network-outbound" d={EXCHANGE_PATHS[0]} />
            <ExchangePulse id="network-inbound" d={EXCHANGE_PATHS[1]} />
            <circle id="network-junction" cx="946" cy="466" r="52" fill="url(#network-halo)" opacity="0" />
            <circle id="network-return-light" cx="1030" cy="412" r="38" fill="url(#network-halo)" opacity="0" />
            <g id="network-customer" transform="translate(1552 505)" opacity="0">
                <circle r="36" fill="url(#network-halo)" />
                <circle id="network-customer-ring" r="19" fill="none" stroke="var(--color-gold-light)" strokeWidth="2" />
            </g>
        </svg>
    );
}
