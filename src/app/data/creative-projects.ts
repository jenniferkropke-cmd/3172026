export type ProjectMediaItem = { title:string; image:string; alt:string; caption:string; video?:string };
export type CreativeProject = { slug: string; title: string; role: string; status: string; description: string; image?: string; media?: ProjectMediaItem[]; link?: string; highlights: {title:string; text:string; url?:string}[] };
export const projects: CreativeProject[] = [
 {slug:"adpkids",title:"American Dance Party for Kids",role:"Host (JK) · Creative development & show production",status:"In development · Barry Edwards Productions LLC",image:"/images/portfolio/adpkids-hero.webp",description:"An interactive children's entertainment experience combining dance, music, animated storytelling and live audience participation. As JK, I’m the show’s host, guiding young audiences through music, movement, storytelling and interactive experiences that encourage them to move, connect and lead with kindness. Behind the scenes, I write the scripts and original song lyrics, develop musical concepts, create the characters and animations, produce their voices and audio, and help plan the live multimedia experience.",highlights:[
 {title:"Meet JK — the host",text:"As the show’s on-stage host, I connect with children through dance, music, playful storytelling and audience participation."},
 {title:"Concept & world building",text:"Show format, Sparkle Square, original character concepts and segment development."},
 {title:"Scriptwriting & songwriting",text:"Episode scripts, host dialogue, character scenes and original song lyrics with AI-assisted music development."},
 {title:"Multimedia production",text:"Animated sequences, visual assets, transitions and production cue planning."},
 {title:"Audience experience",text:"Interactive segments, educational materials, branding concepts and digital promotion."}
 ]},
 {slug:"barry-edwards-productions",title:"Barry Edwards Productions LLC",role:"Executive Producer, Digital Media & Audience Engagement",status:"Current",image:"/images/portfolio/barb-stage.webp",link:"https://bep.llc/",description:"Chicago-based entertainment and media production encompassing original digital programming, live entertainment and family-focused projects. My work connects creative direction, cross-platform content production and audience development.",highlights:[
 {title:"Barb Bailey",text:"Live show photography, promotional graphics, reels, ticket campaigns and publicity for The Night That Never Was and Forever Young.",url:"https://www.youtube.com/@BarryEdwardsPro"},
 {title:"Choo Choo Larry",text:"Model train content, short-form video, series promotion and audience development.",url:"https://www.youtube.com/@BarryEdwardsPro"},
 {title:"Inside Chicago with Barry",text:"Digital series development and Chicago storytelling.",url:"https://www.youtube.com/@BarryEdwardsPro"},
 {title:"Digital media & strategy",text:"Content calendars, social campaigns, video editing, graphics and cross-platform engagement."},
 {title:"American Dance Party for Kids",text:"Creative development for original family entertainment.",url:"/projects/adpkids"}
 ]},
 {slug:"seeds-of-service",title:"Seeds of Service: Sowing Change",role:"Creative consulting & exhibition development",status:"Completed exhibition · 2026",image:"/images/uploads/grand-opening-hero.jpg",link:"https://www.southwestcreativestudio.com/seeds-of-service",description:"An immersive pop-up museum at Southwest Creative Studio celebrating servant leadership through art, history, storytelling, workshops and community engagement.",highlights:[
 {title:"Exhibition development & research",text:"Helped shape the exhibition experience and wrote historical and educational leader profiles."},
 {title:"Design & workshop development",text:"Created promotional, educational and exhibition visuals and developed five interactive workshops."},
 {title:"Community storytelling",text:"Supported digital campaigns, opening documentation, event promotion and reflective storytelling.",url:"/blog/seeds-of-service-grand-opening"}
 ]},
 {slug:"inherited-weather",title:"Inherited Weather",role:"Songwriting, artist branding & storytelling",status:"Independent creative project",image:"/images/uploads/inherited-weather-album.png",link:"/music",description:"An independent album and creative storytelling project exploring healing, identity, resilience and the experiences that shape us.",highlights:[
 {title:"Music & lyrics",text:"Original songwriting and artist storytelling.",url:"/music"},
 {title:"Visual identity & creative writing",text:"Album visuals, reflective essays and digital content.",url:"/blog/inherited-weather-the-stories-behind-my-first-album"}
 ]},
 {slug:"early-childhood-choreography",title:"Early Childhood Choreography & Performance Development",role:"Independent choreographer & instructional video creator",status:"Ongoing independent work · Since 2019",description:"I create age-appropriate original choreography for preschool programs, record movement demonstrations and provide teachers with videos they can share with their students. These resources support holiday shows, graduations and other performances. This work began around 2019, inspired Twinkle Toes Today and continues independently today.",highlights:[]},
 {slug:"dance-and-choreography",title:"Dance, Choreography & Performance",role:"Dancer, choreographer, instructor & artistic director",status:"Creative journey · From age 3",image:"/images/uploads/in-8-counts-blog.png",description:"Dance is the foundation of my creative life. My journey spans childhood training, competitive performance, high school leadership, international performance, collegiate modern dance and professional choreography. It continues through independent preschool choreography, songwriting and children's entertainment production.",highlights:[]},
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
 {slug:"twinkle-toes",title:"Twinkle Toes Today",role:"Founder, Director, Dance Instructor & Choreographer",status:"Past entrepreneurial venture · 2020–2025",link:"https://twinkletoes2day.com/#/",description:"I founded Twinkle Toes Today during the COVID-19 pandemic, building an online dance education business that combined original choreography, instructional content, teaching, brand development and digital experiences. T3 operated from 2020 to 2025.",highlights:[
 {title:"Brand identity & web design",text:"Created the logo and visual identity; developed e-commerce, event registration and live streaming."},
 {title:"Promotional video",text:"Produced videos and event highlights.",url:"https://www.youtube.com/watch?v=uB4MCvUNo4s"},
 {title:"Online store",text:"Built merchandise and ticket-sale workflows.",url:"https://t3-apparel.creator-spring.com/"}
 ]},
 {slug:"prestige",title:"Prestige Transportation Group",role:"Website development & print design",status:"Client project · website support",link:"https://ptglimos.com/",description:"A cohesive brand, website and print presence for a professional transportation company, including design, website content and maintenance.",highlights:[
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
export const currentProjects = projects.filter(p => ["adpkids","barry-edwards-productions","inherited-weather","early-childhood-choreography","prestige"].includes(p.slug));
export const earlierProjects = projects.filter(p => ["seeds-of-service","dehkhoda","say-yes","kids-academy","twinkle-toes"].includes(p.slug));
export const danceTimeline = [
 {date:"Age 3 onward",title:"Des Plaines School of Dance",text:"Started at age three under Nancy Suwalski, training in ballet, tap and jazz. First recital at age five, followed by years of competitive dance and performances."},
 {date:"2004–2008",title:"Maine West Poms & Orchesis",text:"Four-year member of both teams; Poms captain as a sophomore (2005–2006). Studied under Orchesis coach Lisa Jacobs, whose training included Gus Giordano, and choreographed original hip-hop pieces."},
 {date:"January 1, 2008",title:"UDA All Star Team · Paris, France",text:"Selected as the only Maine West Poms team member for the opportunity; represented my school and Illinois in a New Year's Day parade in Paris."},
 {date:"2008–2015",title:"Northeastern Illinois University",text:"Dance scholarship recipient; studied dance, physical education and health, trained under Venetia Stifler, associated with Concert Dance Inc., and performed with Northeastern Repertory Dance Ensemble. Created contemporary and modern choreography; attended American College Dance Festival events and masterclasses."},
 {date:"2012–approximately 2014",title:"Professional dance instruction & choreography",text:"Taught ballet, jazz, lyrical and hip-hop at AMA Dance and Music School and Momentum Performing Arts, instructing dancers ages 4–70 and creating choreography for competitions, recitals, showcases and individual performances."},
 {date:"2015–2020",title:"Continued independent training",text:"Continued taking classes periodically. Throughout my dance career, additional training included Visceral Dance and Lou Conte Dance Studio, along with masterclasses at dance festivals."},
 {date:"2019–Present",title:"Preschool choreography & instructional video",text:"Created original choreography and recorded instructional demonstrations for teachers and their students preparing holiday shows, graduation ceremonies and other performances."},
 {date:"2020–2025",title:"Founder & director · Twinkle Toes Today",text:"Built an online dance education venture during COVID-19, inspired by earlier preschool choreography work. Directed, taught, created curriculum and developed the business's brand and digital experiences."},
 {date:"2025–2026",title:"From movement to songwriting",text:"Developed original lyrics and AI-assisted music concepts, including the dance-inspired song In 8 Counts."},
 {date:"2026–Present",title:"American Dance Party for Kids",text:"Combines dance, teaching, music, writing and visual storytelling in the development of a Barry Edwards Productions LLC children's entertainment project, appearing as host JK."}
];
export const services = [
 {title:"Creative direction & consulting",description:"Concept development, creative strategy, campaign planning and brand positioning."},
 {title:"Branding & graphic design",description:"Logos, visual identity, promotional graphics, print materials and merchandise concepts."},
 {title:"Digital media & social strategy",description:"Content calendars, social campaigns, copywriting and audience engagement."},
 {title:"Video & multimedia",description:"Short-form video, promotional edits, interviews, tutorials and event documentation."},
 {title:"Website design & development",description:"Responsive websites, landing pages, e-commerce, blogs and event registration."},
 {title:"Entertainment & show development",description:"Scripts, show concepts, character development and multimedia production planning."},
 {title:"Interactive experiences",description:"Virtual tours, digital maps, audio guides and educational experiences."},
 {title:"Writing & storytelling",description:"Brand copy, scripts, articles, educational content and original lyrics."},
 {title:"Music, songwriting & audio",description:"Original lyrics, musical concept development, AI-assisted song creation, voice and sound editing, and audio guides."},
 {title:"Dance & choreography",description:"Original developmentally appropriate choreography, performance preparation and instructional dance videos."},
 {title:"Photography & event documentation",description:"Live performance photography, event imagery and visual storytelling."},
 {title:"Educational experiences & workshops",description:"Curriculum, interactive activities, learning resources and workshop development."}
];


export const disciplines = [
 {id:"music", label:"Music & songwriting"},
 {id:"audio", label:"Audio & sound"},
 {id:"dance", label:"Dance & choreography"},
 {id:"entertainment", label:"Entertainment & production"},
 {id:"video", label:"Video & animation"},
 {id:"photography", label:"Photography"},
 {id:"design", label:"Branding & design"},
 {id:"web", label:"Websites & e-commerce"},
 {id:"interactive", label:"Interactive media"},
 {id:"writing", label:"Writing & storytelling"},
 {id:"education", label:"Education & facilitation"},
 {id:"marketing", label:"Marketing & strategy"},
 {id:"direction", label:"Creative direction"}
] as const;
export type Discipline = typeof disciplines[number]["id"];
export type PortfolioWork = { id:string; project:string; title:string; description:string; tags:Discipline[]; image?:string; url?:string; linkLabel?:string };
function work(project:string,id:string,title:string,description:string,tags:Discipline[],image?:string,url?:string,linkLabel?:string):PortfolioWork {
 return {project,id,title,description,tags,image,url,linkLabel};
}
export const portfolioWork:PortfolioWork[] = [
 work("adpkids","original-songs","Original song development & lyric writing","Wrote the original show song lyrics and developed musical concepts, themes, movement prompts and AI-assisted song creation for children's entertainment.",["music","writing","entertainment"]),
 work("adpkids","character-audio","Character voices, dialogue & sound design","Created character voices and dialogue audio, edited sound effects and planned audio playback for animated sequences and live show segments.",["audio","video","entertainment"]),
 work("adpkids","episode-scripts","Episode scriptwriting & storytelling","Wrote the episode script, host dialogue, character scenes and interactive segments designed around kindness, confidence and participation.",["writing","education","entertainment"]),
 work("adpkids","characters","Character creation & world building","Created Beamella, Discobini and Boombixi and developed the visual identity, character concepts, personalities and Sparkle Square world.",["design","video","writing","direction"],asset("sparkle-square")),
 work("adpkids","animation","Animation & screen media","Created animated character scenes, visual storytelling, transitions and multimedia content for the show's live and recorded experience.",["video","entertainment","design"],asset("adpkids-preview")),
 work("adpkids","hosting","Meet JK · Hosting & live audience engagement","Host and performer, connecting with children through dance, music, storytelling and interactive entertainment.",["dance","entertainment","education"]),
 work("adpkids","educational-design","Educational & promotional design","Designed certificates, coloring pages, graphics and interactive learning materials supporting social-emotional learning, servant leadership and inclusive movement.",["design","education","marketing"],asset("adpkids-social")),
 work("adpkids","all-stars-brand","Show branding, team identity & promotion","Developed original brand concepts, performer team identity, apparel concepts and audience-facing creative campaigns.",["design","marketing","direction"]),
 work("adpkids","production-planning","Show development & multimedia production planning","Developed the show format, production cues, stage multimedia, run-of-show planning and audience participation experiences.",["entertainment","direction","audio","interactive"]),
 work("barry-edwards-productions","barb-video","Barb Bailey · Performance video & promotion","Edited performance footage, show trailers, reels and recaps for The Night That Never Was and Forever Young.",["video","entertainment","marketing"],asset("barb-stage")),
 work("barry-edwards-productions","barb-photos","Barb Bailey · Live performance photography","Photographed live shows and performances, creating visual documentation and audience-facing promotional photography.",["photography","entertainment","marketing"],asset("forever-young")),
 work("barry-edwards-productions","barb-campaigns","Barb Bailey · Event marketing & publicity","Created graphics, ticket campaigns, publicity materials and audience engagement initiatives.",["marketing","design","entertainment"],asset("barb-social")),
 work("barry-edwards-productions","larry-video","Choo Choo Larry · Digital series & video","Developed model-train content promotion, short-form video and behind-the-scenes storytelling.",["video","marketing","entertainment"],asset("larry-behind-scenes")),
 work("barry-edwards-productions","larry-brand","Choo Choo Larry · Campaign design & audience development","Created series promotion, campaign graphics and YouTube audience development.",["design","marketing"],asset("larry-all-aboard")),
 work("barry-edwards-productions","inside-chicago","Inside Chicago with Barry · Digital series development","Supported Chicago-focused storytelling, content development and series promotion.",["writing","entertainment","marketing"]),
 work("barry-edwards-productions","digital-strategy","Executive production & digital media strategy","As Executive Producer, Digital Media & Audience Engagement, I develop content calendars, campaigns, cross-platform strategy, promotional media and brand consistency.",["direction","marketing","entertainment"],undefined,"https://bep.llc/","Company website"),
 work("seeds-of-service","exhibition","Exhibition development & consulting","Helped shape the immersive exhibition experience, interactive displays and visitor engagement.",["direction","interactive","education"],"/images/uploads/grand-opening-hero.jpg"),
 work("seeds-of-service","research-narratives","Research, leader profiles & exhibition narratives","Developed historical and contemporary servant leader research, educational profiles, exhibition writing and storytelling.",["writing","education"]),
 work("seeds-of-service","design","Exhibition & educational design","Created exhibition visuals, signage, promotional graphics, participant resources and educational materials.",["design","education","marketing"],"/images/uploads/hopeful-vision-detail.jpg"),
 work("seeds-of-service","workshops","Workshop development & facilitation","Developed five interactive servant leadership workshops, facilitated community discussions and designed activities and learning resources.",["education","interactive","direction"],"/images/uploads/community-tree-wide.jpg"),
 work("seeds-of-service","documentation","Event photography & community storytelling","Documented the exhibition, promoted events and wrote reflective community-centered stories.",["photography","writing","marketing"],"/images/uploads/grand-opening-hero.jpg","/blog/seeds-of-service-grand-opening","Read the exhibition story"),
 work("inherited-weather","songwriting","Independent songwriting & musical development","Original lyrics, musical concepts, AI-assisted song development and emotional storytelling across singles and the Inherited Weather album.",["music","writing"],"/images/uploads/inherited-weather-album.png","/music","Explore music"),
 work("inherited-weather","album-production","Album development & artist direction","Created the independent artist identity, developed album themes, singles and interludes, and managed digital releases.",["music","direction","marketing"],"/images/uploads/inherited-weather-album.png","/music","Listen to releases"),
 work("inherited-weather","visual-identity","Artist branding & release artwork","Created album and single artwork, visual identity and promotional designs.",["design","marketing"],"/images/uploads/inherited-weather-album.png"),
 work("inherited-weather","music-video","Music videos, lyric videos & promotional reels","Developed visual storytelling and promotional videos around independent music releases.",["video","music","marketing"]),
 work("inherited-weather","artist-web","Artist website, music catalog & licensing","Designed the personal artist website, music catalog and listening previews; developed original music licensing opportunities.",["web","music","marketing"],undefined,"/licensing","Music licensing"),
 work("inherited-weather","essays","Creative writing & song backstories","Wrote reflective essays, articles and stories about the experiences behind the music.",["writing","music"],"/images/uploads/inherited-weather-album.png","/blog/inherited-weather-the-stories-behind-my-first-album","Read the album story"),
 work("early-childhood-choreography","preschool-choreography","Preschool choreography & performance preparation","Ongoing original age-appropriate choreography for holiday shows, graduations and other preschool performances.",["dance","education","entertainment"]),
 work("early-childhood-choreography","instructional-demos","Recorded choreography demonstrations","Record myself demonstrating original routines so teachers can share and teach them to their students; provide remote rehearsal resources.",["dance","video","education"]),
 work("dance-and-choreography","training","Dance training & multi-style performance","Training from age three in ballet, tap, jazz and additional styles, competitive dance, workshops and masterclasses, and many performances over more than ten years.",["dance","entertainment"]),
 work("dance-and-choreography","poms","Poms leadership & international performance","Maine West Poms and Orchesis (2004–2008), captain 2005–2006, and UDA All Star performance in Paris on January 1, 2008.",["dance","entertainment","direction"]),
 work("dance-and-choreography","college","Collegiate modern dance & choreography","Dance scholarship recipient at NEIU, Northeastern Repertory Dance Ensemble, contemporary and modern choreography and American College Dance Festival participation.",["dance","education","entertainment"]),
 work("dance-and-choreography","studio-instruction","Professional dance instruction & choreography","Taught ballet, jazz, lyrical and hip-hop at AMA Dance and Music School and Momentum Performing Arts, serving ages 4–70 and choreographing competitions, recitals and showcases.",["dance","education","entertainment"]),
 work("dance-and-choreography","movement-storytelling","From movement to storytelling","How years of choreography and performance shaped my songwriting, creative direction and entertainment work.",["dance","writing","music","direction"],"/images/uploads/in-8-counts-blog.png","/blog/before-i-wrote-songs-i-lived-in-8-counts","Read my dance story"),
 work("twinkle-toes","founding","Dance business ownership & program direction","Founded and ran an online dance education venture from 2020–2025, developing strategy, classes, curriculum and a supportive learning experience.",["dance","direction","education","marketing"]),
 work("twinkle-toes","dance-education","Dance education & choreography","Developed programming, taught dance and created choreography, music mixes and performance concepts.",["dance","education","audio","music","entertainment"]),
 work("twinkle-toes","brand","Branding & visual identity","Created T3's logo, visual identity, flyers, promotional graphics and merchandise concepts.",["design","marketing"]),
 work("twinkle-toes","website","Website, e-commerce & digital registration","Developed the website, online merchandise and ticket sales, class registration and digital enrollment.",["web","interactive","marketing"],undefined,"https://twinkletoes2day.com/#/","Project website"),
 work("twinkle-toes","events","Performance production & digital broadcasts","Produced performance highlights, promotional videos and livestream workflows for dance education.",["video","entertainment","marketing"],undefined,"https://www.youtube.com/watch?v=uB4MCvUNo4s","Watch selected video"),
 work("dehkhoda","audio-tour","Museum audio tour creation & production","Researched, wrote, produced and edited an AI-narrated digital museum audio tour, assembling an educational visitor experience.",["audio","interactive","writing","education"],undefined,"https://youraudiotour.com/tours/welcome-86a096b0-4e17-4fe8-b3f8-81c1d99b22bd/","Explore the audio tour"),
 work("dehkhoda","guided-tours","Group museum tour facilitation","Facilitated guided museum tours for groups, presenting educational content and engaging visitors in servant leadership concepts.",["education","interactive","entertainment"]),
 work("dehkhoda","web-virtual","Website & virtual museum tour","Designed an interactive museum walkthrough, maintained web content and developed educational digital resources.",["web","interactive","education"],undefined,"https://dehfoundation.org/museum-virtual-tour/","Explore virtual tour"),
 work("dehkhoda","research-content","Historical research & educational storytelling","Developed research, museum educational narratives, blog content and scripts.",["writing","education"]),
 work("dehkhoda","campaigns","Marketing, design & multimedia","Created event flyers, promotional graphics, educational videos and social campaigns.",["design","video","marketing"]),
 work("say-yes","map","Interactive childcare provider map","Developed a digital map identifying childcare providers accepting CCAP and helping families access local resources.",["interactive","web","education"],undefined,"https://sayyestochildcare.org/en/ccap-providers-in-northern-cook-county/#provider-list","Explore the map"),
 work("say-yes","tutorials","Multilingual CCAP tutorial production","Researched, scripted and produced step-by-step instructional videos and accessible resources for families.",["video","writing","education"],undefined,"https://sayyestochildcare.org/en/families/#online-application","Explore application resources"),
 work("say-yes","digital","Website & community outreach","Designed and maintained web content, social campaigns and information resources for childcare access.",["web","marketing","education"],undefined,"https://sayyestochildcare.org/en/","Project website"),
 work("say-yes","drives","Community campaign development & design","Created promotional materials and campaigns for school supply, toy and book drives.",["design","marketing","direction"]),
 work("kids-academy","website","Website & internal digital resources","Designed website content, internal resource pages and communication tools.",["web","interactive"]),
 work("kids-academy","virtual-tour","Interactive facility tour","Created a digital walkthrough of the early learning facility.",["interactive","web"],undefined,"https://kidsacademy.love/virtual-tour/","Explore virtual tour"),
 work("kids-academy","event-media","Performance music & multimedia","Mixed music for performances and developed performance-night presentations and technical support.",["music","audio","video","entertainment"]),
 work("kids-academy","communications","Graphic design, educational writing & marketing","Created flyers, promotional graphics, blog articles, social content and early childhood learning resources.",["design","writing","education","marketing"]),
 work("prestige","website","Website design, development & maintenance","Designed and built a professional site, developed the website copy and continued website support.",["web","writing","marketing"],undefined,"https://ptglimos.com/","Visit website"),
 work("prestige","branding","Logo, brand identity & print design","Created the logo and visual identity, business cards and marketing collateral.",["design","marketing","direction"])
];
export const worksForProject = (slug:string) => portfolioWork.filter(item=>item.project===slug);
