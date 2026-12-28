"use client";

import {BadgeCheck, Boxes, ClipboardList, Landmark, ReceiptText, ShieldAlert, ShieldCheck, Truck, UserRound, Warehouse} from "lucide-react";
import {useState, type CSSProperties} from "react";
import {NETWORK_NODES, NETWORK_ROUTE_LABELS, NETWORK_VIEWBOX, type NetworkLabels} from "./hero-network-layout";
import styles from "./hero-network-nodes.module.css";

type NodeId = (typeof NETWORK_NODES)[number]["id"];

const NODE_ICONS = {
    supplier: Boxes,
    bank: Landmark,
    order: ClipboardList,
    risks: ShieldAlert,
    costs: ReceiptText,
    customs: Warehouse,
    insurance: ShieldCheck,
    permits: BadgeCheck,
    logistics: Truck,
    customer: UserRound,
} satisfies Record<NodeId, typeof Landmark>;

function networkPosition(x: number, y: number) {
    return {
        left: `${x / NETWORK_VIEWBOX.width * 100}%`,
        top: `${(y - NETWORK_VIEWBOX.top) / NETWORK_VIEWBOX.height * 100}%`,
    };
}

export default function HeroNetworkNodes({labels}: {labels: NetworkLabels}) {
    const [activeNode, setActiveNode] = useState<NodeId | null>(null);

    return (
        <>
            {NETWORK_ROUTE_LABELS.map(({id, x, y}) => (
                <span key={id} dir="auto" className={styles.routeLabel} style={networkPosition(x, y)}>
                    {labels[id]}
                </span>
            ))}
            <ul className={styles.nodes} onKeyDown={(event) => {
                if (event.key === "Escape") setActiveNode(null);
            }}>
                {NETWORK_NODES.map((node, index) => {
                    const {id, x, y} = node;
                    const Icon = NODE_ICONS[id];

                    return (
                        <li
                            key={id}
                            className={styles.node}
                            data-edge={"edge" in node ? node.edge : undefined}
                            data-active={activeNode === id}
                            style={{...networkPosition(x, y), "--float-delay": `${index * -370}ms`} as CSSProperties}
                        >
                            <button
                                type="button"
                                className={styles.nodeButton}
                                aria-pressed={activeNode === id}
                                onClick={() => setActiveNode((current) => current === id ? null : id)}
                            >
                                <span className={styles.nodeVisual}>
                                    <span className={styles.nodeIcon}><Icon aria-hidden="true" strokeWidth={1.65} /></span>
                                    <span dir="auto" className={styles.nodeLabel}>{labels[id]}</span>
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}
