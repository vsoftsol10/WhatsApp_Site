// import { Play, CheckCircle, Phone, Mail, MapPin } from "lucide-react";
// import Navbar from "../components/Navbar";
// import DemoForm from "../components/DemoForm";
// import Footer from "../components/Footer";

// function DemoPage() {
//   return (
//     <div className="min-h-screen bg-[#f5f5f5]">

//       {/* Navbar */}
//       <Navbar />

//       <main className="px-4 py-8 sm:py-10 md:px-6 md:py-14 lg:py-16">

//         {/* ========================================= */}
//         {/* PAGE HEADER */}
//         {/* ========================================= */}

//         <div className="mx-auto mb-10 sm:mb-12 max-w-5xl text-center">

//           <p className="mb-2 sm:mb-3 text-[18px] sm:text-[22px] font-bold text-[#00c875]">
//             Contact Us
//           </p>

//           <h1
//             className="
//               text-[24px]
//               xs:text-[28px]
//               sm:text-[34px]
//               md:text-[40px]
//               font-bold
//               leading-tight
//               tracking-tight
//               text-gray-900
//             "
//           >
//             Tell us about your team and we'll be in touch.
//           </h1>

//           <p
//             className="
//               mx-auto
//               mt-3
//               sm:mt-4
//               max-w-[650px]
//               text-[14px]
//               leading-6
//               sm:leading-7
//               text-gray-500
//               md:text-[16px]
//             "
//           >
//             Get a personalized walkthrough and discover how WhatsApp CRM
//             can help your team manage conversations, leads, and follow-ups.
//           </p>

//         </div>


//         {/* ========================================= */}
//         {/* MAIN CONTENT */}
//         {/* ========================================= */}

//         <div
//           className="
//             mx-auto
//             grid
//             max-w-7xl
//             grid-cols-1
//             gap-6
//             sm:gap-8
//             lg:grid-cols-[1.05fr_0.95fr]
//             lg:items-stretch
//           "
//         >

//           {/* ======================================= */}
//           {/* LEFT - FORM */}
//           {/* ======================================= */}

//           <DemoForm />


//           {/* ======================================= */}
//           {/* RIGHT - SEE IT IN ACTION */}
//           {/* ======================================= */}

//           <div
//             className="
//               flex
//               flex-col
//               rounded-2xl
//               bg-gradient-to-br
//               from-[#00c875]
//               to-[#00ad69]
//               p-5
//               sm:p-7
//               text-white
//               shadow-[0_8px_30px_rgba(0,200,117,0.18)]
//               md:p-8
//               lg:p-9
//             "
//           >

//             {/* Heading */}

//             <div>
//               <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.4px]">
//                 See it in action
//               </h2>

//               <p className="mt-2 sm:mt-3 max-w-[500px] text-[13px] sm:text-[14px] leading-6 text-white/90 md:text-[15px]">
//                 Watch a quick walkthrough of how teams use WhatsApp CRM to
//                 manage leads, automate follow-ups, and keep everything in one
//                 place.
//               </p>
//             </div>


//             {/* ===================================== */}
//             {/* VIDEO */}
//             {/* ===================================== */}

//             <div
//               className="
//                 relative
//                 mt-6
//                 sm:mt-7
//                 h-[200px]
//                 sm:h-[260px]
//                 md:h-[290px]
//                 lg:h-[310px]
//                 overflow-hidden
//                 rounded-2xl
//                 bg-gray-200
//                 shadow-lg
//               "
//             >

//               <img
//                 src="/images/demo.png"
//                 alt="WhatsApp CRM dashboard"
//                 className="h-full w-full object-cover"
//               />

//               {/* Overlay */}

//               <div className="absolute inset-0 bg-black/15" />


//               {/* Play */}

//               <button
//                 type="button"
//                 aria-label="Play demo"
//                 className="
//                   absolute
//                   left-1/2
//                   top-1/2
//                   flex
//                   h-14
//                   w-14
//                   sm:h-16
//                   sm:w-16
//                   -translate-x-1/2
//                   -translate-y-1/2
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-white
//                   text-[#00c875]
//                   shadow-[0_8px_25px_rgba(0,0,0,0.20)]
//                   transition
//                   duration-200
//                   hover:scale-110
//                   hover:bg-white
//                 "
//               >
//                 <Play
//                   size={24}
//                   fill="currentColor"
//                   strokeWidth={0}
//                 />
//               </button>

//             </div>


//             {/* ===================================== */}
//             {/* FEATURES */}
//             {/* ===================================== */}

//             <div className="mt-6 sm:mt-7 space-y-3.5 sm:space-y-4">

//               <div className="flex items-center gap-3">
//                 <CheckCircle
//                   size={20}
//                   strokeWidth={2}
//                   className="shrink-0 text-white"
//                 />

//                 <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
//                   Lead management & assignment
//                 </span>
//               </div>


//               <div className="flex items-center gap-3">
//                 <CheckCircle
//                   size={20}
//                   strokeWidth={2}
//                   className="shrink-0 text-white"
//                 />

//                 <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
//                   Automated follow-ups & reminders
//                 </span>
//               </div>


//               <div className="flex items-center gap-3">
//                 <CheckCircle
//                   size={20}
//                   strokeWidth={2}
//                   className="shrink-0 text-white"
//                 />

//                 <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
//                   Team collaboration & reporting
//                 </span>
//               </div>

//             </div>


//             {/* Bottom message */}

//             <div className="mt-auto pt-6 sm:pt-7">

//               <div className="rounded-xl bg-white/10 px-4 sm:px-5 py-3.5 sm:py-4 backdrop-blur-sm">
//                 <p className="text-[12px] sm:text-[13px] font-medium leading-5 text-white/95">
//                   Everything your team needs to turn WhatsApp conversations
//                   into organized customer relationships.
//                 </p>
//               </div>

//             </div>

//           </div>

//         </div>


//         {/* ========================================= */}
//         {/* CONTACT INFORMATION */}
//         {/* ========================================= */}

//         <div
//           className="
//             mx-auto
//             mt-12
//             max-w-7xl
//             border-t
//             border-gray-200
//             pt-8
//             sm:mt-14
//             sm:pt-10
//             md:mt-16
//             md:pt-12
//           "
//         >

//           <div
//             className="
//               grid
//               grid-cols-1
//               gap-6
//               sm:grid-cols-2
//               sm:gap-8
//               lg:grid-cols-[1.05fr_1fr_1fr_1fr]
//               lg:items-start
//               lg:gap-10
//             "
//           >

//             {/* ===================================== */}
//             {/* CONTACT HEADING */}
//             {/* ===================================== */}

//             <div>
//               <h2
//                 className="
//                   text-[22px]
//                   font-bold
//                   tracking-[-0.5px]
//                   text-gray-900
//                   sm:text-[24px]
//                   md:text-[28px]
//                 "
//               >
//                 Contact{" "}
//                 <span className="text-[#00c875]">
//                   Information
//                 </span>
//               </h2>

//               <p className="mt-2 sm:mt-3 max-w-[300px] text-[14px] sm:text-[15px] leading-6 text-gray-500">
//                 Prefer to reach out directly? Here are our details.
//               </p>
//             </div>


//             {/* ===================================== */}
//             {/* PHONE */}
//             {/* ===================================== */}

//             <div className="flex items-start gap-4 sm:gap-5">

//               <div
//                 className="
//                   flex
//                   h-[50px]
//                   w-[50px]
//                   sm:h-[60px]
//                   sm:w-[60px]
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-[#e9f9f1]
//                   text-[#00c875]
//                 "
//               >
//                 <Phone
//                   size={24}
//                   strokeWidth={2}
//                 />
//               </div>

//               <div>
//                 <p
//                   className="
//                     text-[13px]
//                     sm:text-[14px]
//                     font-medium
//                     uppercase
//                     tracking-[0.3px]
//                     text-gray-400
//                   "
//                 >
//                   Phone
//                 </p>

//                 <p className="mt-1 sm:mt-2 text-[15px] sm:text-[16px] font-semibold text-gray-900">
//                   +91 90954 22237
//                 </p>

//                 <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500">
//                   Available 24/7
//                 </p>
//               </div>

//             </div>


//             {/* ===================================== */}
//             {/* EMAIL */}
//             {/* ===================================== */}

//             <div className="flex items-start gap-4 sm:gap-5">

//               <div
//                 className="
//                   flex
//                   h-[50px]
//                   w-[50px]
//                   sm:h-[60px]
//                   sm:w-[60px]
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-[#e9f9f1]
//                   text-[#00c875]
//                 "
//               >
//                 <Mail
//                   size={24}
//                   strokeWidth={2}
//                 />
//               </div>

//               <div>
//                 <p
//                   className="
//                     text-[13px]
//                     sm:text-[14px]
//                     font-medium
//                     uppercase
//                     tracking-[0.3px]
//                     text-gray-400
//                   "
//                 >
//                   Email
//                 </p>

//                 <p className="mt-1 sm:mt-2 break-all text-[15px] sm:text-[16px] font-semibold text-gray-900">
//                   vatupvsoft@gmail.com
//                 </p>

//                 <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500">
//                   Reply within 24 hours
//                 </p>
//               </div>

//             </div>


//             {/* ===================================== */}
//             {/* OFFICE */}
//             {/* ===================================== */}

//             <div className="flex items-start gap-4 sm:gap-5">

//               <div
//                 className="
//                   flex
//                   h-[50px]
//                   w-[50px]
//                   sm:h-[60px]
//                   sm:w-[60px]
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-[#e9f9f1]
//                   text-[#00c875]
//                 "
//               >
//                 <MapPin
//                   size={24}
//                   strokeWidth={2}
//                 />
//               </div>

//               <div>
//                 <p
//                   className="
//                     text-[13px]
//                     sm:text-[14px]
//                     font-medium
//                     uppercase
//                     tracking-[0.3px]
//                     text-gray-400
//                   "
//                 >
//                   Office
//                 </p>

//                 <p
//                   className="
//                     mt-1
//                     sm:mt-2
//                     text-[14px]
//                     sm:text-[16px]
//                     font-semibold
//                     leading-6
//                     sm:leading-7
//                     text-gray-900
//                   "
//                 >
//                   Vannarapettai, Tirunelveli,
//                   <br />
//                   Tamilnadu - 627003, India.
//                 </p>
//               </div>

//             </div>

//           </div>

//         </div>

//       </main>

//       <Footer />

//     </div>
//   );
// }

// export default DemoPage;



// import { CheckCircle, Phone, Mail, MapPin } from "lucide-react";
// import Navbar from "../components/Navbar";
// import DemoForm from "../components/DemoForm";
// import Footer from "../components/Footer";

// // ============================================================
// // 👉 PUT YOUR YOUTUBE EMBED LINK HERE
// // Format: https://www.youtube.com/embed/VIDEO_ID
// // Example: "https://www.youtube.com/embed/dQw4w9WgXcQ"
// // ============================================================
// const DEMO_EMBED_URL = "https://drive.google.com/file/d/1Hn6pr3FxlYqYUyh9iSdz0UkRYHnYD2D_/view?usp=sharing";

// function DemoPage() {
//   return (
//     <div className="min-h-screen bg-[#f5f5f5]">

//       {/* Navbar */}
//       <Navbar />

//       <main className="px-4 py-8 sm:py-10 md:px-6 md:py-14 lg:py-16">

//         {/* ========================================= */}
//         {/* PAGE HEADER */}
//         {/* ========================================= */}

//         <div className="mx-auto mb-10 sm:mb-12 max-w-5xl text-center">

//           <p className="mb-2 sm:mb-3 text-[18px] sm:text-[22px] font-bold text-[#00c875]">
//             Contact Us
//           </p>

//           <h1
//             className="
//               text-[24px]
//               xs:text-[28px]
//               sm:text-[34px]
//               md:text-[40px]
//               font-bold
//               leading-tight
//               tracking-tight
//               text-gray-900
//             "
//           >
//             Tell us about your team and we'll be in touch.
//           </h1>

//           <p
//             className="
//               mx-auto
//               mt-3
//               sm:mt-4
//               max-w-[650px]
//               text-[14px]
//               leading-6
//               sm:leading-7
//               text-gray-500
//               md:text-[16px]
//             "
//           >
//             Get a personalized walkthrough and discover how WhatsApp CRM
//             can help your team manage conversations, leads, and follow-ups.
//           </p>

//         </div>


//         {/* ========================================= */}
//         {/* MAIN CONTENT */}
//         {/* ========================================= */}

//         <div
//           className="
//             mx-auto
//             grid
//             max-w-7xl
//             grid-cols-1
//             gap-6
//             sm:gap-8
//             lg:grid-cols-[1.05fr_0.95fr]
//             lg:items-stretch
//           "
//         >

//           {/* ======================================= */}
//           {/* LEFT - FORM */}
//           {/* ======================================= */}

//           <DemoForm />


//           {/* ======================================= */}
//           {/* RIGHT - SEE IT IN ACTION */}
//           {/* ======================================= */}

//           <div
//             className="
//               flex
//               flex-col
//               rounded-2xl
//               bg-gradient-to-br
//               from-[#00c875]
//               to-[#00ad69]
//               p-5
//               sm:p-7
//               text-white
//               shadow-[0_8px_30px_rgba(0,200,117,0.18)]
//               md:p-8
//               lg:p-9
//             "
//           >

//             {/* Heading */}

//             <div>
//               <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.4px]">
//                 See it in action
//               </h2>

//               <p className="mt-2 sm:mt-3 max-w-[500px] text-[13px] sm:text-[14px] leading-6 text-white/90 md:text-[15px]">
//                 Watch a quick walkthrough of how teams use WhatsApp CRM to
//                 manage leads, automate follow-ups, and keep everything in one
//                 place.
//               </p>
//             </div>


//             {/* ===================================== */}
//             {/* VIDEO */}
//             {/* ===================================== */}

//             <div
//               className="
//                 relative
//                 mt-6
//                 sm:mt-7
//                 h-[200px]
//                 sm:h-[260px]
//                 md:h-[290px]
//                 lg:h-[310px]
//                 overflow-hidden
//                 rounded-2xl
//                 bg-gray-200
//                 shadow-lg
//               "
//             >

//               {/* YouTube video - shown directly with its own player UI */}
//               <iframe
//                 className="absolute inset-0 h-full w-full"
//                 src={DEMO_EMBED_URL}
//                 title="WhatsApp CRM demo video"
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                 referrerPolicy="strict-origin-when-cross-origin"
//                 allowFullScreen
//               />

//             </div>


//             {/* ===================================== */}
//             {/* FEATURES */}
//             {/* ===================================== */}

//             <div className="mt-6 sm:mt-7 space-y-3.5 sm:space-y-4">

//               <div className="flex items-center gap-3">
//                 <CheckCircle
//                   size={20}
//                   strokeWidth={2}
//                   className="shrink-0 text-white"
//                 />

//                 <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
//                   Lead management & assignment
//                 </span>
//               </div>


//               <div className="flex items-center gap-3">
//                 <CheckCircle
//                   size={20}
//                   strokeWidth={2}
//                   className="shrink-0 text-white"
//                 />

//                 <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
//                   Automated follow-ups & reminders
//                 </span>
//               </div>


//               <div className="flex items-center gap-3">
//                 <CheckCircle
//                   size={20}
//                   strokeWidth={2}
//                   className="shrink-0 text-white"
//                 />

//                 <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
//                   Team collaboration & reporting
//                 </span>
//               </div>

//             </div>


//             {/* Bottom message */}

//             <div className="mt-auto pt-6 sm:pt-7">

//               <div className="rounded-xl bg-white/10 px-4 sm:px-5 py-3.5 sm:py-4 backdrop-blur-sm">
//                 <p className="text-[12px] sm:text-[13px] font-medium leading-5 text-white/95">
//                   Everything your team needs to turn WhatsApp conversations
//                   into organized customer relationships.
//                 </p>
//               </div>

//             </div>

//           </div>

//         </div>


//         {/* ========================================= */}
//         {/* CONTACT INFORMATION */}
//         {/* ========================================= */}

//         <div
//           className="
//             mx-auto
//             mt-12
//             max-w-7xl
//             border-t
//             border-gray-200
//             pt-8
//             sm:mt-14
//             sm:pt-10
//             md:mt-16
//             md:pt-12
//           "
//         >

//           <div
//             className="
//               grid
//               grid-cols-1
//               gap-6
//               sm:grid-cols-2
//               sm:gap-8
//               lg:grid-cols-[1.05fr_1fr_1fr_1fr]
//               lg:items-start
//               lg:gap-10
//             "
//           >

//             {/* ===================================== */}
//             {/* CONTACT HEADING */}
//             {/* ===================================== */}

//             <div>
//               <h2
//                 className="
//                   text-[22px]
//                   font-bold
//                   tracking-[-0.5px]
//                   text-gray-900
//                   sm:text-[24px]
//                   md:text-[28px]
//                 "
//               >
//                 Contact{" "}
//                 <span className="text-[#00c875]">
//                   Information
//                 </span>
//               </h2>

//               <p className="mt-2 sm:mt-3 max-w-[300px] text-[14px] sm:text-[15px] leading-6 text-gray-500">
//                 Prefer to reach out directly? Here are our details.
//               </p>
//             </div>


//             {/* ===================================== */}
//             {/* PHONE */}
//             {/* ===================================== */}

//             <div className="flex items-start gap-4 sm:gap-5">

//               <div
//                 className="
//                   flex
//                   h-[50px]
//                   w-[50px]
//                   sm:h-[60px]
//                   sm:w-[60px]
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-[#e9f9f1]
//                   text-[#00c875]
//                 "
//               >
//                 <Phone
//                   size={24}
//                   strokeWidth={2}
//                 />
//               </div>

//               <div>
//                 <p
//                   className="
//                     text-[13px]
//                     sm:text-[14px]
//                     font-medium
//                     uppercase
//                     tracking-[0.3px]
//                     text-gray-400
//                   "
//                 >
//                   Phone
//                 </p>

//                 <p className="mt-1 sm:mt-2 text-[15px] sm:text-[16px] font-semibold text-gray-900">
//                   +91 90954 22237
//                 </p>

//                 <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500">
//                   Available 24/7
//                 </p>
//               </div>

//             </div>


//             {/* ===================================== */}
//             {/* EMAIL */}
//             {/* ===================================== */}

//             <div className="flex items-start gap-4 sm:gap-5">

//               <div
//                 className="
//                   flex
//                   h-[50px]
//                   w-[50px]
//                   sm:h-[60px]
//                   sm:w-[60px]
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-[#e9f9f1]
//                   text-[#00c875]
//                 "
//               >
//                 <Mail
//                   size={24}
//                   strokeWidth={2}
//                 />
//               </div>

//               <div>
//                 <p
//                   className="
//                     text-[13px]
//                     sm:text-[14px]
//                     font-medium
//                     uppercase
//                     tracking-[0.3px]
//                     text-gray-400
//                   "
//                 >
//                   Email
//                 </p>

//                 <p className="mt-1 sm:mt-2 break-all text-[15px] sm:text-[16px] font-semibold text-gray-900">
//                   vatupvsoft@gmail.com
//                 </p>

//                 <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500">
//                   Reply within 24 hours
//                 </p>
//               </div>

//             </div>


//             {/* ===================================== */}
//             {/* OFFICE */}
//             {/* ===================================== */}

//             <div className="flex items-start gap-4 sm:gap-5">

//               <div
//                 className="
//                   flex
//                   h-[50px]
//                   w-[50px]
//                   sm:h-[60px]
//                   sm:w-[60px]
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-full
//                   bg-[#e9f9f1]
//                   text-[#00c875]
//                 "
//               >
//                 <MapPin
//                   size={24}
//                   strokeWidth={2}
//                 />
//               </div>

//               <div>
//                 <p
//                   className="
//                     text-[13px]
//                     sm:text-[14px]
//                     font-medium
//                     uppercase
//                     tracking-[0.3px]
//                     text-gray-400
//                   "
//                 >
//                   Office
//                 </p>

//                 <p
//                   className="
//                     mt-1
//                     sm:mt-2
//                     text-[14px]
//                     sm:text-[16px]
//                     font-semibold
//                     leading-6
//                     sm:leading-7
//                     text-gray-900
//                   "
//                 >
//                   Vannarapettai, Tirunelveli,
//                   <br />
//                   Tamilnadu - 627003, India.
//                 </p>
//               </div>

//             </div>

//           </div>

//         </div>

//       </main>

//       <Footer />

//     </div>
//   );
// }

// export default DemoPage;



import { CheckCircle, Phone, Mail, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import DemoForm from "../components/DemoForm";
import Footer from "../components/Footer";

// ============================================================
// 👉 PUT YOUR DEMO VIDEO LINK HERE
// You can paste the normal Google Drive share link, for example:
// "https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
// The code below converts it to the embeddable /preview link.
// (YouTube embed links like https://www.youtube.com/embed/VIDEO_ID
// also work and are left unchanged.)
//
// The Drive file must be shared as: Anyone with the link -> Viewer
// ============================================================
const DEMO_VIDEO_LINK =
  "https://drive.google.com/file/d/1Hn6pr3FxlYqYUyh9iSdz0UkRYHnYD2D_/view?usp=sharing";

// Converts a Google Drive share link into an embeddable /preview link
function getEmbedUrl(link) {
  const match = link.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if (match) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return link;
}

const DEMO_EMBED_URL = getEmbedUrl(DEMO_VIDEO_LINK);

function DemoPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">

      {/* Navbar */}
      <Navbar />

      <main className="px-4 py-8 sm:py-10 md:px-6 md:py-14 lg:py-16">

        {/* ========================================= */}
        {/* PAGE HEADER */}
        {/* ========================================= */}

        <div className="mx-auto mb-10 sm:mb-12 max-w-5xl text-center">

          <p className="mb-2 sm:mb-3 text-[18px] sm:text-[22px] font-bold text-[#00c875]">
            Contact Us
          </p>

          <h1
            className="
              text-[24px]
              xs:text-[28px]
              sm:text-[34px]
              md:text-[40px]
              font-bold
              leading-tight
              tracking-tight
              text-gray-900
            "
          >
            Tell us about your team and we'll be in touch.
          </h1>

          <p
            className="
              mx-auto
              mt-3
              sm:mt-4
              max-w-[650px]
              text-[14px]
              leading-6
              sm:leading-7
              text-gray-500
              md:text-[16px]
            "
          >
            Get a personalized walkthrough and discover how WhatsApp CRM
            can help your team manage conversations, leads, and follow-ups.
          </p>

        </div>


        {/* ========================================= */}
        {/* MAIN CONTENT */}
        {/* ========================================= */}

        <div
          className="
            mx-auto
            grid
            max-w-7xl
            grid-cols-1
            gap-6
            sm:gap-8
            lg:grid-cols-[1.05fr_0.95fr]
            lg:items-stretch
          "
        >

          {/* ======================================= */}
          {/* LEFT - FORM */}
          {/* ======================================= */}

          <DemoForm />


          {/* ======================================= */}
          {/* RIGHT - SEE IT IN ACTION */}
          {/* ======================================= */}

          <div
            className="
              flex
              flex-col
              rounded-2xl
              bg-gradient-to-br
              from-[#00c875]
              to-[#00ad69]
              p-5
              sm:p-7
              text-white
              shadow-[0_8px_30px_rgba(0,200,117,0.18)]
              md:p-8
              lg:p-9
            "
          >

            {/* Heading */}

            <div>
              <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.4px]">
                See it in action
              </h2>

              <p className="mt-2 sm:mt-3 max-w-[500px] text-[13px] sm:text-[14px] leading-6 text-white/90 md:text-[15px]">
                Watch a quick walkthrough of how teams use WhatsApp CRM to
                manage leads, automate follow-ups, and keep everything in one
                place.
              </p>
            </div>


            {/* ===================================== */}
            {/* VIDEO */}
            {/* ===================================== */}

            <div
              className="
                relative
                mt-6
                sm:mt-7
                h-[200px]
                sm:h-[260px]
                md:h-[290px]
                lg:h-[310px]
                overflow-hidden
                rounded-2xl
                bg-gray-200
                shadow-lg
              "
            >

              {/* Demo video - Google Drive /preview embed (or YouTube embed) */}
              <iframe
                className="absolute inset-0 h-full w-full"
                src={DEMO_EMBED_URL}
                title="WhatsApp CRM demo video"
                frameBorder="0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />

            </div>


            {/* ===================================== */}
            {/* FEATURES */}
            {/* ===================================== */}

            <div className="mt-6 sm:mt-7 space-y-3.5 sm:space-y-4">

              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  strokeWidth={2}
                  className="shrink-0 text-white"
                />

                <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
                  Lead management & assignment
                </span>
              </div>


              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  strokeWidth={2}
                  className="shrink-0 text-white"
                />

                <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
                  Automated follow-ups & reminders
                </span>
              </div>


              <div className="flex items-center gap-3">
                <CheckCircle
                  size={20}
                  strokeWidth={2}
                  className="shrink-0 text-white"
                />

                <span className="text-[13px] sm:text-[14px] font-medium md:text-[15px]">
                  Team collaboration & reporting
                </span>
              </div>

            </div>


            {/* Bottom message */}

            <div className="mt-auto pt-6 sm:pt-7">

              <div className="rounded-xl bg-white/10 px-4 sm:px-5 py-3.5 sm:py-4 backdrop-blur-sm">
                <p className="text-[12px] sm:text-[13px] font-medium leading-5 text-white/95">
                  Everything your team needs to turn WhatsApp conversations
                  into organized customer relationships.
                </p>
              </div>

            </div>

          </div>

        </div>


        {/* ========================================= */}
        {/* CONTACT INFORMATION */}
        {/* ========================================= */}

        <div
          className="
            mx-auto
            mt-12
            max-w-7xl
            border-t
            border-gray-200
            pt-8
            sm:mt-14
            sm:pt-10
            md:mt-16
            md:pt-12
          "
        >

          <div
            className="
              grid
              grid-cols-1
              gap-6
              sm:grid-cols-2
              sm:gap-8
              lg:grid-cols-[1.05fr_1fr_1fr_1fr]
              lg:items-start
              lg:gap-10
            "
          >

            {/* ===================================== */}
            {/* CONTACT HEADING */}
            {/* ===================================== */}

            <div>
              <h2
                className="
                  text-[22px]
                  font-bold
                  tracking-[-0.5px]
                  text-gray-900
                  sm:text-[24px]
                  md:text-[28px]
                "
              >
                Contact{" "}
                <span className="text-[#00c875]">
                  Information
                </span>
              </h2>

              <p className="mt-2 sm:mt-3 max-w-[300px] text-[14px] sm:text-[15px] leading-6 text-gray-500">
                Prefer to reach out directly? Here are our details.
              </p>
            </div>


            {/* ===================================== */}
            {/* PHONE */}
            {/* ===================================== */}

            <div className="flex items-start gap-4 sm:gap-5">

              <div
                className="
                  flex
                  h-[50px]
                  w-[50px]
                  sm:h-[60px]
                  sm:w-[60px]
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-[#e9f9f1]
                  text-[#00c875]
                "
              >
                <Phone
                  size={24}
                  strokeWidth={2}
                />
              </div>

              <div>
                <p
                  className="
                    text-[13px]
                    sm:text-[14px]
                    font-medium
                    uppercase
                    tracking-[0.3px]
                    text-gray-400
                  "
                >
                  Phone
                </p>

                <p className="mt-1 sm:mt-2 text-[15px] sm:text-[16px] font-semibold text-gray-900">
                  +91 90954 22237
                </p>

                <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500">
                  Available 24/7
                </p>
              </div>

            </div>


            {/* ===================================== */}
            {/* EMAIL */}
            {/* ===================================== */}

            <div className="flex items-start gap-4 sm:gap-5">

              <div
                className="
                  flex
                  h-[50px]
                  w-[50px]
                  sm:h-[60px]
                  sm:w-[60px]
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-[#e9f9f1]
                  text-[#00c875]
                "
              >
                <Mail
                  size={24}
                  strokeWidth={2}
                />
              </div>

              <div>
                <p
                  className="
                    text-[13px]
                    sm:text-[14px]
                    font-medium
                    uppercase
                    tracking-[0.3px]
                    text-gray-400
                  "
                >
                  Email
                </p>

                <p className="mt-1 sm:mt-2 break-all text-[15px] sm:text-[16px] font-semibold text-gray-900">
                  vatupvsoft@gmail.com
                </p>

                <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] text-gray-500">
                  Reply within 24 hours
                </p>
              </div>

            </div>


            {/* ===================================== */}
            {/* OFFICE */}
            {/* ===================================== */}

            <div className="flex items-start gap-4 sm:gap-5">

              <div
                className="
                  flex
                  h-[50px]
                  w-[50px]
                  sm:h-[60px]
                  sm:w-[60px]
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  bg-[#e9f9f1]
                  text-[#00c875]
                "
              >
                <MapPin
                  size={24}
                  strokeWidth={2}
                />
              </div>

              <div>
                <p
                  className="
                    text-[13px]
                    sm:text-[14px]
                    font-medium
                    uppercase
                    tracking-[0.3px]
                    text-gray-400
                  "
                >
                  Office
                </p>

                <p
                  className="
                    mt-1
                    sm:mt-2
                    text-[14px]
                    sm:text-[16px]
                    font-semibold
                    leading-6
                    sm:leading-7
                    text-gray-900
                  "
                >
                  Vannarapettai, Tirunelveli,
                  <br />
                  Tamilnadu - 627003, India.
                </p>
              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

export default DemoPage;