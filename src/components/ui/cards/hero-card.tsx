import GlassCard, {type GlassCardProps} from "./glass-card";

export default function HeroCard(props: Omit<GlassCardProps, "tone">) {
    return <GlassCard {...props} tone="accent" />;
}
