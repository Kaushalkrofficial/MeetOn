import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react"

const slides = [
    {
        image: "https://www.gstatic.com/meet/user_edu_get_a_link_light_90698cd7b4ca04d3005c962a3756c42d.svg",
        title: "Get a link you can share",
        description: "Click New meeting to get a link you can send to people you want to meet with",
    },
    {
        image: "https://www.gstatic.com/meet/user_edu_scheduling_light_b352efa017e4f8f1ffda43e847820322.svg",
        title: "Plan ahead",
        description: "Click New meeting to schedule meetings in Google Calendar and send invites to participants",
    },
    {
        image: "https://www.gstatic.com/meet/user_edu_safety_light_e04a2bbb449524ef7e49ea36d5f25b65.svg",
        title: "Your meeting is safe",
        description: "No one can join a meeting unless invited or admitted by the host",
    },
]

export default function MeetingFeature() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        //Example = currentSlide =0 and slide length=3
        //nextIndex=(1+1)% 3
        // 2 % 3=2
        const nextIndex = (currentSlide + 1) % slides.length;
        setCurrentSlide(nextIndex);
    }
    const prevSlide = () => {
        //Example = currentSlide =0 and slide length=3
        //nextIndex=(1-1 +3)% 3
        // 2 % 3=2
        const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        setCurrentSlide(prevIndex);
    }
    return (
        <div className="flex flex-col items-center">
            <div className="relative">
                <Image
                    src={slides[currentSlide].image}
                    width={300}
                    height={300}
                    alt="Feature_meeting"
                    className="rounded-full w-40 h-40 md:w-64 md:h-64"
                />
                <Button variant="ghost"
                    size="icon"
                    onClick={prevSlide}
                    className="absolute left-0 top-1/2 -translate-y-1/4"
                >
                    <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button variant="ghost"
                    size="icon"
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 -translate-y-1/4" >
                    <ChevronRight className="h-6 w-6" />
                </Button>

            </div>

            <h2 className="text-2x1 font-semibold mt-6 mb-2 text-gray-900 dark:text-white">
                {slides[currentSlide].title}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-center max-w-sm">
                {slides[currentSlide].description}
            </p>
            <div className="flex justify-center space-x-3 mt-4">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-4 h-4 rounded-full transition-all duration-300 ${index == currentSlide
                                ? "bg-blue-500 scale-110"
                                : "bg-gray-200 hover:bg-gray-500"
                            }`}
                    />
                ))}
            </div>
        </div>
    )
}