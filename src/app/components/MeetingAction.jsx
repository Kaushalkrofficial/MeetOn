"use client"
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Copy, Link2, LinkIcon, Plus, Video } from "lucide-react";
import { useSession } from "next-auth/react"
import Link from "next/link";
import { useRouter } from "next/navigation";
// import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from 'uuid';

export default function MeetingAction() {
    const { data: session } = useSession();
    const [isLoading, setIsLoading] = useState(false);
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [baseUrl, setBaseUrl] = useState('');
    const router = useRouter();
    const [generatedMeetingUrl, setGeneratedMeetingUrl] = useState('');
    const [meetingLink, setMeetingLink] = useState('');

    useEffect(() => {
        setBaseUrl(window.location.origin)
    }, []);

    const handleCreateMeetingForLater = () => {
        const roomid = uuidv4();
        console.log("this is room id ", roomid);
        const url = `${baseUrl}/video-meeting/${roomid}`
        setGeneratedMeetingUrl(url);
        setDialogOpen(true);
        toast.success('meeting link created successfully.');
    }

    const handleJoinMeeting = () => {
        if (meetingLink) {
            setIsLoading(true);
            const formattedLink = meetingLink.includes('http') ?
                meetingLink
                : `${baseUrl}/video-meeting/${meetingLink}`
            router.push(formattedLink);
            toast.info('joining meeting...');
        } else {
            toast.error('please enter a valid link or code.')
        }
    }

    //Instant start meeting
    const handleStartMeeting = () => {
        setIsLoading(true);
        const roomid = uuidv4();
        const meetingUrl = `${baseUrl}/video-meeting/${roomid}`
        router.push(meetingUrl);
        toast.info('joining meeting...');
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedMeetingUrl);
        toast.info('meeting link copied to clipboard.')
    }
    return (
        <>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Button className='w-full sm:w-auto ' size='lg'>
                            <Video className="w-5 h-5 mr-2" />
                            New meeting
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-full">
                        <DropdownMenuItem className="flex w-full " onClick={handleCreateMeetingForLater}>
                            <Link2 className="w-4 h-4 mr-2 flex" />
                            create a meeting for later
                        </DropdownMenuItem>
                        <hr />
                        <DropdownMenuItem onClick={handleStartMeeting}>
                            <Plus className="w-4 h-4 mr-2" />
                            start an instant meeting
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <div className="flex w-full sm:w-auto relative">
                    <span className="absolute left-2 top-1/2 transform -translate-y-1/2">
                        <LinkIcon className="w-4 h-4 text-gray-400 " />
                    </span>
                    <Input placeholder='Enter a code or link'
                        className='pl-8 rounded-r-none pr-10'
                        value={meetingLink}
                        onChange={e => setMeetingLink(e.target.value)}
                    />
                    <Button variant="secondary" className='ml-2 cursor-pointer' onClick={handleJoinMeeting}>
                        Join
                    </Button>
                </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className='max-w-sm rounded-lg p-6'>
                    <DialogHeader>
                        <DialogTitle className='text-3xl font-normal'>
                            Here's your joining information
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col space-y-4">
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Send this to people that you want to meet with, Make sure that you save it so that you can use it later, too.
                        </p>
                        <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-4 rounded-lg ">
                            <span className="text-">
                                {generatedMeetingUrl.slice(0, 30)}...
                            </span>
                            <Button variant="ghost" className='hover:bg-gray-200' onClick={copyToClipboard}>
                                <Copy className="w-5 h-5 text-orange-500" />
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}