"use client"

interface Props {
    title: string
    subtitle: string
    pos?: 'left' | 'center' | 'right'
}

export default function Title({
    title,
    subtitle,
    pos = 'left'
}: Props) {

    // Map positions to Tailwind classes
    const alignmentMap = {
        left: { container: 'items-start', text: 'text-left' },
        center: { container: 'items-center', text: 'text-center' },
        right: { container: 'items-end', text: 'text-right' },
    }

    // Fallback to 'left' if pos is somehow undefined
    const classes = alignmentMap[pos] || alignmentMap.left

    return (
        <div className={`mb-6 flex flex-col justify-center ${classes.container}`}>
            <h6 className="flex mb-4">
                <span className="font-bold uppercase border-b-2 border__primary text__primary">
                    {subtitle}
                </span>
            </h6>
            <h1 className={`${classes.text} text-5xl font-serif leading-[2.8rem]`}>
                {title}
            </h1>
        </div>
    )
}