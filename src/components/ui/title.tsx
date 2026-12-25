import Image from "next/image";
import { useLocale } from 'next-intl';

type SectionTitleProps = {
    brand: string,
    title?: string,
    id?: string,
    subTitle?: string,
    description?: string,
    marginTop?: string
}

export default function Title(props: SectionTitleProps
) {
    const locale = useLocale();
    const {brand, title, subTitle, description, marginTop, id} = props
    return (

            <div
                className={`mb-4 ${marginTop ? "mt-"+marginTop : "mt-10"}`}
                style={{opacity: 1, transform: 'none'}}
            >
                {/* Top small label */}
                {title ? (<div className="flex items-center gap-2 overflow-visible">

                    <h2 id={id}
                        className="
                            text-xl
                            font-bold
                            text-accent
                        "
                    >
                        {title}
                    </h2>
                    <div className="relative flex min-w-16 flex-1 flex-col items-end lg:max-w-85">
                        <div
                            className={`w-full h-px ${locale === "fa" ? "bg-linear-to-l" : "bg-linear-to-r"} from-foreground via-foreground/50 to-foreground/0`}>
                        </div>

                        <p className="m-0 lg:text-micro text-micro font-bold absolute bottom-1">
                            <Image src={"/images/logo/logo-f-w.png"} alt={brand} width={70} height={12} className="w-14 sm:w-18" />
                        </p>
                    </div>
                </div>) : null}
                {subTitle ? (
                    <div className="font-light text-base flex items-center gap-2 overflow-visible mt-5">
                    {/* Divider SVG */}
                    <div className="icon-display">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="0" fill="var(--color-text-primary)">
                                <animate attributeName="r" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99"
                                         repeatCount="indefinite" values="0;11"></animate>
                                <animate attributeName="opacity" calcMode="spline" dur="1.2s"
                                         keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="1;0"></animate>
                            </circle>
                        </svg>
                    </div>
                    <p className="mt-4 text-lg font-semibold text-foreground">
                    {subTitle}
                </p>
                </div>) : null}
                {description ? (<div className="font-light text-base flex items-center gap-2 overflow-visible mt-5">
                    <p className="heading-4 text-foreground">
                    {description}
                </p>
                </div>) : null }
            </div>
    )
}
