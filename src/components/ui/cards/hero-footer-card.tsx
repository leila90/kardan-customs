import GlassCard, {type GlassCardProps} from "./glass-card";

export default function HeroFooterCard(props: Omit<GlassCardProps, "tone">) {
    return <GlassCard {...props} tone="hero" />;
}
