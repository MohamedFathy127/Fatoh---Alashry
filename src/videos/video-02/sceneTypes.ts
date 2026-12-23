export type SceneNode = {
    title: string;
    detail: string;
    x: number;
    y: number;
    tag?: string;
    width?: number;
    keywords?: string[];
};

export type SceneSpec = {
    eyebrow: string;
    headline: string;
    metric?: string;
    nodes: SceneNode[];
    links: readonly (readonly [number, number])[];
};
