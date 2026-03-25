'use client'
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";
import Header from "./components/Header";
import MeetingAction from "./components/MeetingAction";
import MeetingFeature from "./components/MeetingFeature";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const { data: session, status } = useSession();
 
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="flex-grow p-8 mt-32">
        <div className="max-w-7x1 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                Video calls and meetings for everyone
              </h1>
              <p className="text-3xl text-gray-600 dark:text-gray-300 mb-12">
                Connect, collaborate and celebrate from anywhere with MeetOn
              </p>
              <MeetingAction />

            </div>
            <div className="md:w-1/2 ">
          <MeetingFeature/>
            </div>
          </div>

        </div>
      </main>
    </div>
    // <div>

    // </div>
  );
}
