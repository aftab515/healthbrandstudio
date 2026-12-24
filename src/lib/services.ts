import type { ClipName } from "@/components/clip";

export type Service = {
  /** Address of the page: /services/<slug>/. Also list it in public/sitemap.xml. */
  slug: string;
  n: string;
  t: string;
  i: string[];
  clip: ClipName;
  /** Title in Google results. Keep it under about 60 characters. */
  title: string;
  /** Text under the title in Google results. Keep it under about 155 characters. */
  description: string;
  heading: string;
  intro: string;
  sections: { h: string; p: string }[];
  faqs: { q: string; a: string }[];
};

/**
 * The six services, used by the homepage panels and by one page per service.
 * Keep the text free of promises about patients, appointments, leads or revenue.
 */
export const services: Service[] = [
  {
    slug: "social-media-management",
    n: "01",
    t: "Healthcare Social Media Management",
    i: ["Social media strategy", "Monthly content planning", "Professional post design", "Publishing and scheduling", "Reels strategy", "Engagement management", "Performance reporting"],
    clip: "phone",
    title: "Social Media Management for Doctors & Clinics, Faisalabad",
    description:
      "Social media management for doctors, clinics and hospitals: monthly planning, post design, reels, publishing and reporting. Based in Faisalabad, Pakistan.",
    heading: "Social media management for doctors and clinics",
    intro:
      "Running a practice leaves little time for Facebook and Instagram. We plan, design, publish and look after your pages, so they stay active, consistent and professional.",
    sections: [
      { h: "A plan before the first post", p: "We start with your practice, your services and the people you want to reach. From that we build a monthly calendar that mixes educational posts, carousels, stories and reels, so your page is never a row of random greetings and holiday cards." },
      { h: "You approve, we publish", p: "Designs and captions are prepared in advance. Content with medical information is shown to you for review when it is needed, and only approved content is scheduled and published." },
      { h: "Looking after the page", p: "We help manage comments and messages in a polite, careful tone, and we never give individual medical advice in public replies. Regular reports show what was published and how people responded, and the next plan builds on that." },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "Our work centres on Facebook and Instagram, with posts, carousels, stories and reels." },
      { q: "Do I have to write the content?", a: "No. You share your knowledge and answer our questions. We turn it into topics, captions and designs for you to review." },
    ],
  },
  {
    slug: "doctor-personal-branding",
    n: "02",
    t: "Doctor Personal Branding",
    i: ["Personal brand strategy", "Content positioning", "Educational content", "Professional profile development", "Thought-leadership content", "Digital authority building"],
    clip: "explain",
    title: "Personal Branding for Doctors | HealthBrand Studio",
    description:
      "Personal branding for doctors and specialists: positioning, professional profiles and educational content that shows your expertise. Faisalabad, Pakistan.",
    heading: "Personal branding for doctors and specialists",
    intro:
      "People often look a doctor up online before they visit. Personal branding makes sure that what they find is clear, professional and true to how you practise.",
    sections: [
      { h: "What you want to be known for", p: "A cardiologist, a dermatologist and a pediatrician should not sound the same. We define your field, the questions you answer best and the tone that suits you, and use that as the guide for everything that follows." },
      { h: "A profile that explains you", p: "Your photo, bio, highlights and pinned posts should tell a visitor in a few seconds who you are, what you treat and how to reach your clinic. We put these in order first, because every post leads back to them." },
      { h: "Teaching instead of advertising", p: "Clear answers to everyday health questions show expertise better than claims do. We turn your knowledge into short videos and posts in simple language, with your review before publication." },
    ],
    faqs: [
      { q: "I am not comfortable on camera. Can we still work together?", a: "Yes. We can begin with written posts and carousels, and add video when you feel ready." },
      { q: "Is personal branding different from promoting my clinic?", a: "Yes. A personal brand is about you and your expertise, and it stays with you. Clinic branding is about the place, its team and its services. Many doctors use both." },
    ],
  },
  {
    slug: "healthcare-content-creation",
    n: "03",
    t: "Healthcare Content Creation",
    i: ["Educational posts", "Social media carousels", "Patient-awareness content", "Reels", "Healthcare campaigns", "Infographics", "Content writing"],
    clip: "desk",
    title: "Healthcare Content Creation for Doctors & Clinics",
    description:
      "Healthcare content for doctors, clinics and hospitals: educational posts, carousels, infographics, reels and awareness campaigns in clear, simple language.",
    heading: "Healthcare content people can understand",
    intro:
      "Medical knowledge is hard to follow when it is full of technical words. We turn it into posts, carousels, infographics and reels that patients and families can understand and share.",
    sections: [
      { h: "One topic, many formats", p: "A single question, such as when a child's fever needs a doctor, can become a short video, a carousel, a story series and an infographic. That keeps your message consistent and makes good use of the time you give us." },
      { h: "Simple, never careless", p: "We keep content general and educational. It explains, it points people to their doctor and it does not replace a consultation. Relevant content is reviewed by a healthcare professional before it is published when required." },
      { h: "Awareness campaigns", p: "Health days, seasonal illnesses and Ramzan are good moments to teach. We prepare campaigns around them early, so the material is ready and checked before the day arrives." },
    ],
    faqs: [
      { q: "Who checks the medical facts?", a: "You or another healthcare professional on your side reviews relevant content before publication. We handle the writing and design." },
      { q: "Can you work with content we already have?", a: "Yes. Leaflets, presentations and old posts are often a good starting point for new designs." },
    ],
  },
  {
    slug: "medical-video-production",
    n: "04",
    t: "Video Production & Editing",
    i: ["Doctor interviews", "Educational videos", "Clinic introduction videos", "Reels", "Awareness videos", "Professional editing", "Captions and subtitles"],
    clip: "consult",
    title: "Doctor Reels & Medical Video Production, Faisalabad",
    description:
      "Medical video production and editing for doctors, clinics and hospitals: reels, doctor interviews, clinic introductions and captions. Faisalabad, Pakistan.",
    heading: "Reels and medical videos for doctors and clinics",
    intro:
      "Video lets people see and hear a doctor before they meet. We help you with what to say, how to say it and how to turn the recording into a finished video.",
    sections: [
      { h: "Prepared before recording", p: "Each video starts with one question and a short script or talking points. You know what you will say before the camera is on, which keeps the recording calm and the message clear." },
      { h: "Edited for the phone", p: "Most people watch on a phone, often without sound. We cut long pauses, add captions and subtitles, and shape the video for reels, stories or a longer explanation." },
      { h: "Videos for the whole practice", p: "Beyond reels, we produce doctor interviews, awareness videos and introductions that show a visitor what your clinic looks like and what to expect at a first visit." },
    ],
    faqs: [
      { q: "Can you edit videos I record myself?", a: "Yes. You can record on your phone and we do the editing, captions and design." },
      { q: "Do you show patients in videos?", a: "Educational videos do not need patients. If a patient is ever part of a video, their clear permission must come first." },
    ],
  },
  {
    slug: "clinic-hospital-branding",
    n: "05",
    t: "Clinic & Hospital Brand Identity",
    i: ["Logo and visual identity", "Color systems", "Typography", "Brand guidelines", "Social media identity", "Marketing collateral", "Digital communication materials"],
    clip: "clinic",
    title: "Clinic & Hospital Branding, Logo and Identity Design",
    description:
      "Brand identity for clinics and hospitals: logo, colours, typography, guidelines, social media identity and printed material. Based in Faisalabad, Pakistan.",
    heading: "Branding and logo design for clinics and hospitals",
    intro:
      "A clinic is seen on its sign, its prescription pad, its page and its reports. A brand identity makes all of them look like they belong to the same careful place.",
    sections: [
      { h: "More than a logo", p: "A logo alone does not keep a brand consistent. We design the whole system around it: colours, lettering, image style and layouts that work on a signboard as well as on a phone screen." },
      { h: "Rules your team can follow", p: "Brand guidelines explain in plain words how to use the logo, colours and type. Your staff, printer and designer then all work from the same page." },
      { h: "Ready for daily use", p: "We prepare the pieces you need, such as social media templates, printed material and digital communication, so the new identity is used from the first day." },
    ],
    faqs: [
      { q: "We already have a logo. Can you keep it?", a: "Yes. We can build colours, type and templates around your current logo, or refine it if it causes problems in use." },
      { q: "Is this only for large hospitals?", a: "No. A single-doctor clinic needs a consistent identity just as much. The scope is simply smaller." },
    ],
  },
  {
    slug: "healthcare-digital-marketing",
    n: "06",
    t: "Digital Marketing & Advertising",
    i: ["Meta advertising", "Facebook & Instagram campaigns", "Campaign strategy", "Audience research", "Ad creative development", "Campaign optimization", "Performance tracking"],
    clip: "call",
    title: "Healthcare Digital Marketing & Clinic Ads, Faisalabad",
    description:
      "Healthcare digital marketing for doctors, clinics and hospitals: Facebook and Instagram ads, audience research, ad design and tracking. Faisalabad, Pakistan.",
    heading: "Digital marketing and ads for doctors and clinics",
    intro:
      "Facebook and Instagram ads can bring your message to people in your area who do not follow you yet. We plan, design and manage these campaigns with the care that healthcare needs.",
    sections: [
      { h: "A clear aim for each campaign", p: "Introducing a new clinic, explaining a service and sharing a health message are different jobs. We agree the aim first, then choose the audience, the area and the message to fit it." },
      { h: "Honest advertising", p: "Healthcare ads need careful wording. We avoid exaggerated claims, before-and-after pressure and fear, and we keep to facts that you can stand behind." },
      { h: "Tracked and improved", p: "We follow how each ad performs, stop what is not working and improve what is. You see the numbers as they are, in a report you can read without a marketing background." },
    ],
    faqs: [
      { q: "Do you guarantee a number of patients or leads?", a: "No. We do not promise patients, appointments, leads or revenue. We commit to careful work and open reporting." },
      { q: "Should I run ads before my page is ready?", a: "Usually not. People who see an ad often open the page next, so we suggest putting your profile and a few good posts in place first." },
    ],
  },
];
