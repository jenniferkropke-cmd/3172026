export type ProjectMediaItem = { title:string; image:string; alt:string; caption:string; video?:string };
export type CreativeProject = { slug: string; title: string; role: string; status: string; description: string; image?: string; media?: ProjectMediaItem[]; link?: string; highlights: {title:string; text:string; url?:string}[] };
export const projects: CreativeProject[] = [
 {slug:"adpkids",title:"American Dance Party for Kids",role:"Host (JK) · Creative development & show production",status:"In development · Barry Edwards Productions LLC",image:"/images/portfolio/adpkids-hero.webp",description:"An interactive children's entertainment experience combining dance, music, animated storytelling and live audience participation. As JK, I’m the show’s host, guiding young audiences through music, movement, storytelling and interactive experiences that encourage them to move, connect and lead with kindness. Behind the scenes, I help develop the creative vision, scripts, characters and multimedia elements that bring the show to life.",highlights:[
 {title:"Meet JK — the host",text:"As the show’s on-stage host, I connect with children through dance, music, playful storytelling and audience participation."},
 {title:"Concept & world building",text:"Show format, Sparkle Square, original character concepts and segment development."},
 {title:"Scriptwriting & songwriting",text:"Episode scripts, host dialogue, character scenes and original song lyrics with AI-assisted music development."},
 {title:"Multimedia production",text:"Animated sequences, visual assets, transitions and production cue planning."},
 {title:"Audience experience",text:"Interactive segments, educational materials, branding concepts and digital promotion."}
 ]},
 {slug:"barry-edwards-productions",title:"Barry Edwards Productions LLC",role:"Executive Producer, Digital Media & Audience Engagement",status:"Current",image:"/images/portfolio/barb-stage.webp",link:"https://bep.llc/",description:"Chicago-based entertainment and media production encompassing original digital programming, live entertainment and family-focused projects. My work connects creative direction, cross-platform content production and audience development.",highlights:[
 {title:"Barb Bailey",text:"Promotional graphics, reels, ticket campaigns and publicity for The Night That Never Was and Forever Young.",url:"https://www.youtube.com/@BarryEdwardsPro"},
 {title:"Choo Choo Larry",text:"Model train content, short-form video, series promotion and audience development.",url:"https://www.youtube.com/@BarryEdwardsPro"},
 {title:"Inside Chicago with Barry",text:"Digital series development and Chicago storytelling.",url:"https://www.youtube.com/@BarryEdwardsPro"},
 {title:"Digital media & strategy",text:"Content calendars, copywriting, social campaigns, video editing, graphics and cross-platform engagement."},
 {title:"American Dance Party for Kids",text:"Creative development for original family entertainment.",url:"/projects/adpkids"}
 ]},
 {slug:"seeds-of-service",title:"Seeds of Service: Sowing Change",role:"Creative consulting & exhibition development",status:"2026 exhibition",image:"/images/uploads/grand-opening-hero.jpg",link:"https://www.southwestcreativestudio.com/seeds-of-service",description:"An immersive pop-up museum at Southwest Creative Studio celebrating servant leadership through art, history, storytelling, workshops and community engagement.",highlights:[
 {title:"Exhibition development & research",text:"Helped shape the exhibition experience and wrote historical and educational leader profiles."},
 {title:"Design & workshop development",text:"Created promotional, educational and exhibition visuals and developed five interactive workshops."},
 {title:"Community storytelling",text:"Supported digital campaigns, opening documentation, event promotion and reflective storytelling.",url:"/blog/seeds-of-service-grand-opening"}
 ]},
 {slug:"inherited-weather",title:"Inherited Weather",role:"Songwriting, artist branding & storytelling",status:"Independent creative project",image:"/images/uploads/inherited-weather-album.png",link:"/music",description:"An independent album and creative storytelling project exploring healing, identity, resilience and the experiences that shape us.",highlights:[
 {title:"Music & lyrics",text:"Original songwriting and artist storytelling.",url:"/music"},
 {title:"Visual identity & creative writing",text:"Album visuals, reflective essays and digital content.",url:"/blog/inherited-weather-the-stories-behind-my-first-album"}
 ]},
 {slug:"dehkhoda",title:"Dehkhoda Education Foundation",role:"Multimedia & digital storytelling",status:"Past project",link:"https://dehfoundation.org/",description:"I previously supported the foundation's cultural and educational initiatives through creative digital media, museum storytelling and content production.",highlights:[
 {title:"Museum audio tour",text:"Wrote, produced and edited an AI-narrated audio tour.",url:"https://youraudiotour.com/tours/welcome-86a096b0-4e17-4fe8-b3f8-81c1d99b22bd/"},
 {title:"Virtual tour & website",text:"Designed an interactive museum experience and maintained web content.",url:"https://dehfoundation.org/museum-virtual-tour/"},
 {title:"Marketing & multimedia",text:"Created event graphics, videos, blog content and social media campaigns."}
 ]},
 {slug:"say-yes",title:"Say Yes To Childcare",role:"Digital campaign & accessibility resources",status:"Past project",link:"https://sayyestochildcare.org/en/",description:"I previously worked on a community initiative promoting access to childcare assistance and resources for families.",highlights:[
 {title:"Multilingual tutorials",text:"Researched, scripted and produced CCAP application resources.",url:"https://sayyestochildcare.org/en/families/#online-application"},
 {title:"Interactive provider map",text:"Developed a digital map identifying centers accepting CCAP.",url:"https://sayyestochildcare.org/en/ccap-providers-in-northern-cook-county/#provider-list"},
 {title:"Community campaigns",text:"Created digital content, websites and promotional materials for school supply, toy and book drives."}
 ]},
 {slug:"kids-academy",title:"Kids Academy Early Learning Center",role:"Web & multimedia projects",status:"Selected earlier work",link:"https://kidsacademy.love/",description:"Website content, communication resources and multimedia projects supporting an early learning center.",highlights:[
 {title:"Interactive virtual tour",text:"Created a digital walkthrough of the facility.",url:"https://kidsacademy.love/virtual-tour/"},
 {title:"Digital communications",text:"Designed social graphics, educational blog content and internal resource pages."},
 {title:"Event multimedia",text:"Mixed music and built performance-night presentations."}
 ]},
 {slug:"twinkle-toes",title:"Twinkle Toes Today",role:"Branding, web & dance media",status:"Selected earlier work",link:"https://twinkletoes2day.com/#/",description:"Digital experiences and visual identity for a dance education initiative.",highlights:[
 {title:"Brand identity & web design",text:"Created the logo and visual identity; developed e-commerce, event registration and live streaming."},
 {title:"Promotional video",text:"Produced videos and event highlights.",url:"https://www.youtube.com/watch?v=uB4MCvUNo4s"},
 {title:"Online store",text:"Built merchandise and ticket-sale workflows.",url:"https://t3-apparel.creator-spring.com/"}
 ]},
 {slug:"prestige",title:"Prestige Transportation Group",role:"Website development & print design",status:"Selected earlier work",link:"https://ptglimos.com/",description:"A cohesive digital and print presence for a professional transportation company.",highlights:[
 {title:"Website design & development",text:"Designed and built the company's website around its services and booking process.",url:"https://ptglimos.com/"},
 {title:"Business cards",text:"Designed print collateral aligned with the company's visual identity."}
 ]}
];
const asset = (name:string) => "/images/portfolio/" + name + ".webp";
const still = (name:string,title:string,alt:string,caption:string):ProjectMediaItem => ({title,image:asset(name),alt,caption});
const clip = (name:string,title:string,alt:string,caption:string):ProjectMediaItem => ({...still(name,title,alt,caption),video:"/images/portfolio/"+name+".mp4"});
const seed = (name:string,title:string,alt:string,caption:string):ProjectMediaItem => ({title,image:"/images/uploads/"+name+".jpg",alt,caption});
const galleries: Record<string,ProjectMediaItem[]> = {
  "adpkids": [
    still("adpkids-hero","Welcome to Sparkle Square","Beamella, Discobini and Boombixi in a neon dance plaza","Visual development for the show's animated world."),
    clip("adpkids-preview","Animated dance preview","Animated characters dancing in a colorful setting","A silent excerpt of promotional animation."),
    still("sparkle-square","Sparkle Square in motion","A collage of three colorful animated dance party scenes","Environment design and story development."),
    still("beamella","Beamella","Beamella character design sheet","Selected character visual development."),
    still("discobini","Discobini","Discobini disco-ball character design sheet","Selected character visual development."),
    still("boombixi","Boombixi","Boombixi boombox character design sheet","Selected character visual development."),
    still("adpkids-social","Meet the Sparkle Square friends","Social graphic inviting viewers to choose a character","Audience engagement and promotional creative.")
  ],
  "barry-edwards-productions": [
    still("forever-young","Forever Young","Barb Bailey performing onstage at the Gateway Lounge","Live entertainment event photography."),
    clip("barb-preview","Barb Bailey performance reel","Vertical performance video of Barb Bailey onstage","Silent excerpt of short-form entertainment promotion."),
    still("barb-social","Barb Request Line","Social graphic asking audiences which song Barb should sing next","Audience engagement campaign creative."),
    still("larry-all-aboard","Choo Choo Larry: All Aboard","Model railroad surrounded by garden greenery with promotional typography","Series branding and launch promotion."),
    clip("larry-preview","Choo Choo Larry promo","Animated vertical model railroad promotional graphic","Silent promotional preview."),
    still("larry-behind-scenes","Behind the scenes","Production team filming at the Chicago Botanic Garden","Behind-the-scenes storytelling and social creative.")
  ],
  "seeds-of-service": [
    seed("grand-opening-hero","Grand opening","Seeds of Service exhibition opening","Documentation of the exhibition launch."),
    seed("community-tree-wide","Community tree","Interactive community tree installation","A participatory exhibition experience."),
    seed("empathy-room-wide","Empathy","View of the empathy exhibition room","Exhibition storytelling and educational experience."),
    seed("listening-room-wide","Listening","View of the listening exhibition room","Immersive learning and reflection."),
    seed("hopeful-vision-detail","Hopeful vision","Detail of a hopeful vision exhibition display","Exhibition materials and storytelling."),
    seed("stewardship-room-wide","Stewardship","View of the stewardship exhibition room","Exploring leadership and care through exhibition design.")
  ]
};
for (const project of projects) project.media = galleries[project.slug];
export const featuredProjects = projects.slice(0,4);
export const services = [
 {title:"Creative direction & consulting",description:"Concept development, creative strategy, campaign planning and brand positioning."},
 {title:"Branding & graphic design",description:"Logos, visual identity, promotional graphics, print materials and merchandise concepts."},
 {title:"Digital media & social strategy",description:"Content calendars, social campaigns, copywriting and audience engagement."},
 {title:"Video & multimedia",description:"Short-form video, promotional edits, interviews, tutorials and event documentation."},
 {title:"Website design & development",description:"Responsive websites, landing pages, e-commerce, blogs and event registration."},
 {title:"Entertainment & show development",description:"Scripts, show concepts, character development and multimedia production planning."},
 {title:"Interactive experiences",description:"Virtual tours, digital maps, audio guides and educational experiences."},
 {title:"Writing & storytelling",description:"Brand copy, scripts, articles, educational content and original lyrics."}
];
