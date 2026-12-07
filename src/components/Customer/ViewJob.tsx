"use client";

import {
  useGetRemoteListingJobsUsingTanstack,
  useGetSingleRemiteListingUsingTanstack,
} from "@/app/dal/remoteData/getData";
import SingleJobLoadingErrorUI from "../Loaders/SingleJobLoadingErrorUI";
import SingleJobLoadingUI from "../Loaders/SingleJobLoadingUI";
import Image from "next/image";
import { DateFormatter } from "@/lib/utils";
import DOMPurify from "isomorphic-dompurify";
import { Button } from "../ui/button";
import { Link } from "next-view-transitions";
import { ArrowUpRight, CalendarPlus, CalendarX, MapPin } from "lucide-react";
import {
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  NativeShareButton,
  NativeShareIcon,
  TelegramIcon,
  TelegramShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  XIcon,
  XShareButton,
} from "react-share";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

import { SubscribedUserProp } from "@/types/subscribedUser";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { axiosInstance } from "@/app/dal/remoteData/mutateData";
import ResumeAnalyseBtn from "./ResumeAnalyseBtn";
import rehypeRaw from "rehype-raw";
import { UploadedResumeDataProps } from "@/types/subscriptions";
import ResumeAnalyseBtn2 from "./ResumeAnalyseBtn2";

export default function ViewJob({
  jobsId,
  userResume,
}: {
  jobsId: string;
  userResume: UploadedResumeDataProps;
}) {
  const { user } = useUser();

  const {
    data: singleJob,
    isLoading,
    isError,
  } = useGetSingleRemiteListingUsingTanstack(jobsId);
  const { data: remoteJobs } = useGetRemoteListingJobsUsingTanstack();

  const filteredRemoteJob = remoteJobs?.find(
    (job) => job.jobsId == parseInt(`${jobsId}`),
  );

  const [generation, setGeneration] = useState("");
  // const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loggedUser, setLoggedUser] = useState<SubscribedUserProp | undefined>(
    undefined,
  );

  const cleanHtml = (html: string) =>
    DOMPurify.sanitize(html.replace(/&nbsp;/g, " "));

  useEffect(() => {
    async function getLoggedUserData() {
      try {
        const result = await axiosInstance.get<SubscribedUserProp>(
          `/api/BydUsers/getUserDetailsByEmail?email=${user?.primaryEmailAddress?.emailAddress}`,
        );
        setLoggedUser(result.data);
      } catch (error) {
        console.log(
          "Error Getting logged User subscription information in resume upload",
          error,
        );
      }
    }

    if (user?.primaryEmailAddress?.emailAddress) {
      getLoggedUserData();
    }
  }, [user?.primaryEmailAddress?.emailAddress]);

  // console.log("VIEW_JOB_LOG", singleJob?.[0].sectionDescription);
  return (
    <>
      <section className="container mx-auto   min-h-screen pt-2 md:pt-4 px-1 md:px-4 overflow-x-hidden">
        {isLoading && <SingleJobLoadingUI />}
        {isError && <SingleJobLoadingErrorUI />}

        <div className="py-10 flex flex-row-reverse flex-wrap md:flex-nowrap justify-center w-full  mx-auto  px-4 gap-4 lg:gap-x-14">
          <div className="w-full ">
            {filteredRemoteJob && (
              <div className="  gap-4 rounded-lg py-4 md:px-8 mb-12">
                <div className="">
                  <div className="flex flex-wrap lg:flex-nowrap items-center gap-4">
                    <Image
                      src={filteredRemoteJob?.imageUrl}
                      height={400}
                      width={400}
                      alt={`${filteredRemoteJob.companyName} image`}
                      className="object-contain  size-12 md:size-32 border rounded-md"
                    />
                    <h3 className="text-3xl">
                      {filteredRemoteJob?.companyName}
                    </h3>
                  </div>

                  <div className="my-10 space-y-4">
                    <p className="text-xl font-medium ml-4">
                      <span className="font-bold block text-xs -ml-4 mr-1">
                        Role:
                      </span>
                      {filteredRemoteJob.jobName}
                    </p>
                    <p className="text-lg font-medium ml-4">
                      <span className="font-bold block text-xs -ml-4 mr-1">
                        Department:
                      </span>
                      {filteredRemoteJob.jobSubCategory}
                    </p>
                    <p className="text-base font-medium ml-4">
                      <span className="font-bold block text-xs -ml-4 mr-1">
                        {/* Location: */}
                        <MapPin />
                      </span>
                      {filteredRemoteJob.jobCategory}
                    </p>
                  </div>
                </div>
                <div className="space-y-8">
                  <p className="flex items-center gap-1 rounded-xl bg-green-100 text-green-400 py-1 px-4 w-72">
                    <span className="font-semibold text-sm mr-1">
                      Posted on:
                    </span>
                    <CalendarPlus size={24} className="" />
                    {DateFormatter(`${filteredRemoteJob.dateCreated}`)}
                  </p>
                  <p className="flex items-center gap-1 rounded-xl bg-red-100 text-red-400 py-1 px-4 w-72">
                    <span className="font-semibold text-sm mr-1">
                      Deadline on:
                    </span>
                    <CalendarX size={24} className="" />
                    {DateFormatter(`${filteredRemoteJob.endDate}`)}
                  </p>

                  <Button
                    variant="outline"
                    size="lg"
                    className={clsx(
                      "w-72 my-8 flex text-black border-bts-BrownFour bg-bts-BrownFour hover:bg-bts-BrownThree hover:text-white hover:scale-105 transition duration-500 text-base",
                      filteredRemoteJob.companyName == "Beyond the Savannah" &&
                        "hidden",
                    )}
                  >
                    <Link
                      href={`${filteredRemoteJob.jobUrl}`}
                      target="_blank"
                      className="flex items-center"
                    >
                      Apply for position
                      <ArrowUpRight size={4} />
                    </Link>
                  </Button>

                  {/* {singleJob &&
                    (loggedUser != undefined ||
                      userResume?.resumeUrl != null) &&
                    loggedUser?.imageUrl != "" && (
                      <>
                        <div className="relative">
                          <ResumeAnalyseBtn
                            loggedUser={loggedUser}
                            userResumeUrl={userResume?.resumeUrl as string}
                            singleJob={singleJob}
                            generation={generation}
                            setGeneration={setGeneration}
                          />
                          
                          <div className={`rounded-lg ${generation!="" && "bg-sky-50"} px-3 py-4 mt-2 mb-10 md:absolute md:top-12 w-full md:w-12/12`}>
                            <div className="prose prose-sm">
                              
                              <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeRaw]}
                              >
                                {generation}
                              </ReactMarkdown>
                            </div>
                           
                          </div>
                        </div>
                      </>
                    )} */}
                  {singleJob &&
                    (loggedUser != undefined ||
                      userResume?.resumeUrl != null) &&
                    loggedUser?.imageUrl != "" && (
                      <>
                        <div className="relative">
                          <ResumeAnalyseBtn2
                            loggedUser={loggedUser}
                            userResumeUrl={userResume?.resumeUrl as string}
                            singleJob={singleJob}
                    
                          />
                          {generation!="" ?(
                          <div className="rounded-lg bg-sky-50 px-4 py-4 mt-2 mb-10 md:absolute md:top-12 w-full md:w-12/12">
                            <div className="prose prose-sm">
                              
                              <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeRaw]}
                              >
                                {generation}
                              </ReactMarkdown>
                            </div>
                         
                          </div>

                          ):null}
                        </div>
                      </>
                    )}
                </div>
              </div>
            )}
          </div>
          <div className="w-full grid grid-cols-1 md:grid-cols-1 items-end justify-center gap-4">
            {singleJob && (
              <>
                {singleJob.map((listing) => (
                  <article
                    key={listing.id}
                    className=" border-bts-BrownTwo border-4   rounded-lg py-4  px-2 lg:px-6 min-w-0"
                  >
                    <h3 className="text-xl font-semibold">
                      {listing.sectionName}
                    </h3>

                    <div
                      className="prose prose-sm leading-7 min-w-0  "
                      dangerouslySetInnerHTML={{
                        __html: cleanHtml(listing.sectionDescription),
                      }}
                    />
                  </article>
                ))}
              </>
            )}
            <div className="space-y-4 hidden">
              <p className="">
                Share this remote job opportunity with your friends and
                colleagues
              </p>
              {filteredRemoteJob && (
                <div className="flex flex-wrap gap-4 items-center">
                  
                  <XShareButton
                    text={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    aria-label="Share on X"
                  >
                    <XIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </XShareButton>
                  <NativeShareButton
                    text={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    aria-label="Share via Native Share">
                      <NativeShareIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </NativeShareButton>
                  {/* <LinkedinShareButton
                    // text={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    aria-label="Share on LinkedIn"
                  >
                    <LinkedinIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </LinkedinShareButton> */}
                  <FacebookShareButton
                    hashtag={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    aria-label="Share on Facebook"
                  >
                    <FacebookIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </FacebookShareButton>
                  <WhatsappShareButton
                    message={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    mobileBehavior="web"
                    aria-label="Share on WhatsApp"
                  >
                    <WhatsappIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </WhatsappShareButton>
                  <TelegramShareButton
                    text={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    aria-label="Share on Telegram"
                    mobileBehavior="web"
                  >
                    <TelegramIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </TelegramShareButton>
                  <EmailShareButton
                    to={""}
                    subject={`Job Role: ${filteredRemoteJob.jobName}`}
                    url={`beyondthesavannah.com/Customer/find-jobs/${jobsId}`}
                    aria-label="Share via Email"
                  >
                    <EmailIcon className="size-8 rounded-lg hover:scale-110 transition duration-500" />
                  </EmailShareButton>
                </div>
              )}
            </div>
          </div>
          {!singleJob && <p>We cannot find that particular job listing</p>}
        </div>
      </section>
    </>
  );
}
