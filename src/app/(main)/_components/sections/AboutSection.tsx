"use client";

import { AppInfoData } from "../../_data/sample/AppInfoData";
import ButtonMore from "../buttons/ButtonMore";
import IconDefault from "../icons/IconDefault";
import Title from "../titles/Title";

export default function AboutSection() {
    return (
        <>
            <section className="w-full py-24 text-gray-800">
                <div className="container__primary grid lg:grid-cols-2 grid-cols-1 gap-6">
                    {/* Left Column */}
                    <div>
                        <Title
                            pos="left"
                            subtitle='Our Brand'
                            title='We are a solar energy company.' />

                        <div className="w-full grid grid-cols-2 gap-6">
                            <div className="h-50 w-full bg-gray-500 rounded-xl overflow-hidden"></div>
                            <div className="h-50 w-full bg-gray-500 rounded-xl overflow-hidden"></div>
                        </div>
                    </div>
                    {/* Right Column */}
                    <div>
                        <p className="font-light text-lg pt-10 mb-12">
                            {AppInfoData.description}
                        </p>
                        <div className="grid grid-cols-4 gap-6 mb-12">
                            {AppInfoData.achievements.map((i, key) => (
                                <AchievementCard
                                    key={key}
                                    title={i.title}
                                    subtitle={i.subtitle}
                                />
                            ))}
                        </div>
                        <div className="flex items-center justify-start gap-5">
                            <ButtonMore name="Read More" />
                            <div className="flex items-start justify-start gap-2">
                                <button className="h-14 w-14 bg-emerald-700 flex items-center justify-center rounded-full overflow-hidden p-2 border border-gray-200">
                                    <IconDefault type="phone" css="text-xl text-white" />
                                </button>
                                <p className="font-light text-lg leading-tight">
                                    Talk to us <br />
                                    <span className="font-bold">+263 782 210021</span>
                                </p>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}



interface aProps {
    title: string
    subtitle: string
}

function AchievementCard({ title, subtitle }: aProps) {
    return (
        <div>
            <h3 className="font-bold text-5xl text__primary">
                {title}
            </h3>
            <p className="font-light text-sm">
                {subtitle}
            </p>
        </div>
    )
}