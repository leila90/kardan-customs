export const NETWORK_VIEWBOX = {width: 1672, height: 756, top: 76};

// Anchors and label bounds use the original coordinates of the artwork.
export const NETWORK_NODES = [
    {id: "supplier", x: 210, y: 210, bounds: [143, 228, 149, 49], edge: "left"},
    {id: "bank", x: 555, y: 190, bounds: [516, 211, 69, 40]},
    {id: "order", x: 204, y: 350, bounds: [120, 371, 161, 41], edge: "left"},
    {id: "risks", x: 204, y: 525, bounds: [144, 542, 119, 43], edge: "left"},
    {id: "costs", x: 505, y: 475, bounds: [449, 488, 107, 40]},
    {id: "customs", x: 744, y: 420, bounds: [696, 438, 83, 40]},
    {id: "insurance", x: 442, y: 622, bounds: [410, 648, 68, 42]},
    {id: "permits", x: 720, y: 650, bounds: [666, 671, 106, 43]},
    {id: "logistics", x: 222, y: 674, bounds: [115, 690, 213, 47], edge: "left"},
    {id: "customer", x: 1552, y: 505, bounds: [1503, 537, 125, 44], edge: "right"},
] as const;

export const NETWORK_ROUTE_LABELS = [
    {id: "customerNeed", x: 1255, y: 318, bounds: [1185, 299, 148, 40]},
    {id: "execution", x: 1251, y: 542, bounds: [1158, 523, 183, 41]},
] as const;

export type NetworkLabels = Record<(typeof NETWORK_NODES | typeof NETWORK_ROUTE_LABELS)[number]["id"], string>;
