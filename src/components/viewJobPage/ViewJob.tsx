"use client";
import SingleJobLoadingErrorUI from "@/components/Loaders/SingleJobLoadingErrorUI";
import SingleJobLoadingUI from "@/components/Loaders/SingleJobLoadingUI";
import { Button } from "@/components/ui/button";
import { correctedParsedHTML, DateFormatter } from "@/lib/utils";
import {
  useGetRemoteListingJobsUsingTanstack,
  useGetSingleRemiteListingUsingTanstack,
} from "@/app/dal/remoteData/getData";
import { ArrowUpRight, CalendarPlus, CalendarX } from "lucide-react";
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
import DOMPurify from "isomorphic-dompurify";
import { Link } from "next-view-transitions";
import Image from "next/image";
import clsx from "clsx";
import { usePathname } from "next/navigation";

export default function ViewJob({ jobsId }: { jobsId: string }) {
  const pathName=usePathname()
  const isAdminRoute= pathName.includes('/Admin')
  
  const {
    data: singleJob,
    isLoading,
    isError,
  } = useGetSingleRemiteListingUsingTanstack(jobsId);
  const { data: remoteJobs } = useGetRemoteListingJobsUsingTanstack();

  
  const filteredRemoteJob = remoteJobs?.find(
    (job) => job.jobsId == parseInt(`${jobsId}`),
  );


  const cleanHtml = (html: string) =>DOMPurify.sanitize(html.replace(/&nbsp;/g, " "));

  // console.log("SINGLE JOB", filteredRemoteJob);
  // console.log("SINGLE JOB Details", singleJob);
  return (
    <>
      <section className="container mx-auto  min-h-screen pt-24 md:pt-40 px-4">
        <div className="">
          <h2 className="text-xl">Global Open Roles</h2>
          <div className="border-2 rounded-md border-bts-BrownThree w-36"></div>
          <p className="capitalize text-3xl font-bold text-bts-GreenOne mt-2">
            Remote Opportunity
          </p>
        </div>

        {isLoading && <SingleJobLoadingUI />}
        {isError && <SingleJobLoadingErrorUI />}

        <div className="py-10 flex flex-row-reverse flex-wrap md:flex-nowrap justify-center w-full  mx-auto  px-4 gap-4 lg:gap-x-24">
          <div className="w-full ">
            {filteredRemoteJob && (
              <div className="  gap-4 rounded-lg py-4 px-8 mb-12">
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
                        Location:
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
                </div>
              </div>
            )}
          </div>
          <div className="w-full  space-y-12 grid grid-cols-1 md:grid-cols-1 items-end justify-center gap-4">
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
                      className="prose prose-sm leading-7 min-w-0"
                      dangerouslySetInnerHTML={{
                        
                        __html:cleanHtml(listing.sectionDescription)
                        // __html: correctedParsedHTML(listing.sectionDescription),
                      }}
                    ></div>
                  </article>
                ))}
              </>
            )}
            {/* <div className="space-y-4 "> */}
            <div className={ isAdminRoute ?'space-y-4':'hidden'} >
              <p className="">
                Share this remote job opportunity 
                {/* with your friends and colleagues */}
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
