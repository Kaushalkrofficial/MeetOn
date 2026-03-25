'use client'
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function VideoMeetingPage() {
    const params = useParams();
    const roomID = params.roomid;
    const { data: session, status } = useSession();
    const router = useRouter();
    const containerRef = useRef(null); //ref for video container element
    const [zp, setZp] = useState(null);
    const [isInMeeting, setIsInMeeting] = useState(false);


    useEffect(() => {
        if (status === 'authenticated' && session?.user?.name && containerRef.current) {
            console.log('session is authenticated. meeting joining.')
            joinMeeting(containerRef.current)
        } else {
            console.log('session not authenticated. please login before use.')

        }
    }, [session, status])

    //zp destroy----
    useEffect(() => {
        return () => {
            if (zp) {
                zp.destroy();
            }
        }
    }, [zp])

    let joinMeeting = async (element) => {
        // generate Kit Token
        const appID = Number(process.env.NEXT_PUBLIC_ZEGOAPP_ID);
        const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET;
        if (!appID && !serverSecret) {
            throw new Error('please provide appid and key.')
        }
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomID, session?.user?.id || Date.now().toString(), session?.user?.name || 'Guest');


        // Create instance object from Kit Token.
        const zegoInstance = ZegoUIKitPrebuilt.create(kitToken);
        setZp(zegoInstance);
        // start the call
        zegoInstance.joinRoom({
            container: element,
            sharedLinks: [
                {
                    name: 'join via this link',
                    url: `${window.location.origin}/video-meeting/${roomID}`
                },
            ],
            scenario: {
                mode: ZegoUIKitPrebuilt.GroupCall, // To implement 1-on-1 calls, modify the parameter here to [ZegoUIKitPrebuilt.OneONoneCall].
            },
            showAudioVideoSettingsButton: true,
            showScreenSharingButton: true,
            showTurnOffRemoteCameraButton: true,
            showTurnOffRemoteMicrophoneButton: true,
            showRemoveUserButton: true,
            onJoinRoom: () => {
                toast.success('Meeting joined succesfully.');
                setIsInMeeting(true);
            },
            onLeaveRoom: () => {
                endMeeting();
            }
        });
    };

    //----End Meeting----------
    const endMeeting = () => {
        if (zp) {
            zp.destroy();
        }
        toast.success('Meeting ended.');
        setZp(null);
        setIsInMeeting(false);
        router.push('/');
    }
    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900">


            <div className={`flex-grow flex flex-col md:flex-row relative ${isInMeeting ? 'h-screen' : ''}`}>
                <div ref={containerRef} style={{ height: isInMeeting ? '100%' : 'calc(100vh-4rem)' }}
                    className="video-container flex-grow">
                </div>
            </div>


            {!isInMeeting && (
                <div className="flex flex-col w-full">

                    <div className="p-6 max-w-4xl mx-auto w-full">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                            Meeting Info
                        </h2>

                        <p>Participant - {session?.user?.name}</p>

                        <Button className="w-full bg-red-500  hover:bg-red-200 text-white hover:text-gray-900">
                            End Meeting
                        </Button>
                    </div>

                    <div className="flex flex-col justify-between md:flex-row items-center gap-6 p-6 w-full max-w-6xl mx-auto bg-gray-200 dark:bg-gray-700">
                        <div className="text-center"> 
                            <Image src='/images/videoQuality.jpg' alt="Feature 1" width={150} height={150} className="mx-auto mb-2 rounded-full" />
                            <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white">
                                HD Video Quality</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                Experince crystal clear video call </p> </div>
                        <div className="text-center">
                            <Image src='/images/screenShare.jpg' alt="Feature 2" width={150} height={150} className="mx-auto mb-2 rounded-full" />
                            <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white">
                                Screen Sharing</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-300"> Easily share your screen with participant </p> </div> <div className="text-center"> <Image src='/images/videoSecure.jpg' alt="Feature 2" width={150} height={150} className="mx-auto mb-2 rounded-full" /> <h3 className="text-lg font-semibold mb-1 text-gray-800 dark:text-white"> Secure Meetings</h3> <p className="text-sm text-gray-600 dark:text-gray-300"> Your meetings are protected and private </p> </div>
                    </div>

                </div>
            )}

        </div>
    )
}