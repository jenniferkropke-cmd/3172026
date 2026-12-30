import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import { SEO } from "../components/SEO";
import { 
  Video, 
  Globe, 
  Share2, 
  Compass, 
  Camera, 
  Palette, 
  FileText, 
  BarChart, 
  PlayCircle,
  Film,
  MessageSquare,
  Layout,
  Music2,
  Footprints,
  Headphones,
  GraduationCap
} from "lucide-react";
import { useState } from "react";

const services = [
 {number:"1",icon:Video,title:"Video & multimedia production",description:"Promotional videos, reels, interviews, tutorials, event photography and editing."},
 {number:"2",icon:Globe,title:"Website design & development",description:"Responsive websites, blogs, event registration, e-commerce and multimedia integration."},
 {number:"3",icon:Share2,title:"Digital media & social strategy",description:"Content calendars, copywriting, social campaigns, branded templates, audience engagement and analytics."},
 {number:"4",icon:Compass,title:"Interactive experiences",description:"Immersive virtual tours, interactive maps and audio guides."},
 {number:"5",icon:Palette,title:"Branding & graphic design",description:"Logos, visual identity, design guidelines, print materials and promotional assets."},
 {number:"6",icon:Film,title:"Entertainment & show development",description:"Show concepts, scripts, original character concepts and multimedia production planning."},
 {number:"7",icon:MessageSquare,title:"Creative direction & consulting",description:"Concept development, creative strategy, campaign planning and brand positioning."},
 {number:"8",icon:FileText,title:"Writing & storytelling",description:"Brand copy, scripts, original lyrics, articles and multilingual educational content."},
 {number:"9",icon:Music2,title:"Songwriting & music development",description:"Original lyrics, musical concepts and AI-assisted song development for creative projects."},
 {number:"10",icon:Headphones,title:"Audio & sound production",description:"Voice development, dialogue editing, sound effects, music editing and digital audio tours."},
 {number:"11",icon:Footprints,title:"Dance & preschool choreography",description:"Custom age-appropriate choreography and recorded instructional routines for school performances, graduations and holiday shows."},
 {number:"12",icon:Camera,title:"Photography & event documentation",description:"Live performance photography, event imagery and documentation."},
 {number:"13",icon:GraduationCap,title:"Educational experiences & workshops",description:"Creative curriculum, workshop development, educational activities and facilitation."},
];

const testimonials = [
  {
    quote: "Jennifer captured our wedding day beautifully! The video brought tears to our eyes. She was professional, creative, and made us feel so comfortable. We will treasure this forever.",
    author: "Emily & Jason N.",
    role: "Newlyweds",
  },
  {
    quote: "Working with Jennifer was a game-changer for my brand. She built my website and created an amazing promo video that perfectly captured my vision. Her attention to detail and creative input exceeded my expectations.",
    author: "David M.",
    role: "Content Creator",
  },
  {
    quote: "Jennifer transformed our online presence! Our new website is not only beautiful but also functional and easy to navigate. The SEO improvements she implemented have significantly increased our traffic. Highly recommend!",
    author: "Michael R.",
    role: "Small Business Owner",
  },
];

export default function Services() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Services | Jennifer Kropke — Creative Direction & Digital Media"
        description="Creative direction, entertainment development, branding, websites, video, storytelling and digital media services for businesses, artists and organizations."
        canonical="https://jenniferkropke.com/services"
        keywords="video production services, custom website design, social media content creation, nonprofit video, educational content, event videography, brand identity, Chicago video production, web design services"
      />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-slate-950 text-white py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">Creative services</h1>
            <p className="text-lg text-slate-200">
              From concept to creation, I help businesses, artists, entrepreneurs and organizations bring their ideas to life.
            </p>
          </div>
        </section>

        {/* Intro Section */}
        <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6 text-center">
              Creative solutions built around your vision
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                I specialize in creating tailored digital experiences that combine stunning design, 
                compelling storytelling, and strategic thinking. Whether you need a complete brand 
                overhaul or a single promotional video, I bring creativity, technical expertise, 
                and a passion for mission-driven work to every project.
              </p>
              <p>
                My experience spans entertainment, nonprofits, community initiatives, businesses and independent creative projects. I bring a collaborative, practical approach to each project, respecting your goals, resources and timeline.
              </p>
              <p>
                What sets my work apart is the combination of technical skill and genuine understanding 
                of storytelling. I don't just create websites or videos—I craft experiences that connect 
                emotionally with your audience, inspire action, and amplify your impact. Every project 
                begins with listening: understanding your mission, your audience, and your goals. From 
                there, I develop a custom strategy that leverages the right mix of design, video, and 
                digital tools to bring your vision to life.
              </p>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-gradient-to-br from-teal-50 to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold mb-8 text-center">How I Work</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary mb-3">01</div>
                <h3 className="text-xl font-semibold mb-3">Discovery & Strategy</h3>
                <p className="text-gray-700">
                  We start with a conversation about your goals, audience, and vision. I take time 
                  to understand your organization's unique story and what success looks like for you.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-secondary mb-3">02</div>
                <h3 className="text-xl font-semibold mb-3">Creation & Collaboration</h3>
                <p className="text-gray-700">
                  I develop concepts, share drafts, and incorporate your feedback throughout the process. 
                  You'll never be surprised—collaboration keeps us aligned every step of the way.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary mb-3">03</div>
                <h3 className="text-xl font-semibold mb-3">Delivery & Support</h3>
                <p className="text-gray-700">
                  I deliver polished, professional work on time and provide guidance on implementation. 
                  Post-launch support ensures everything runs smoothly and achieves your objectives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-12">What I Offer</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.number}
                    className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg hover:border-primary transition-all"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <Icon className="w-6 h-6 text-secondary mt-1" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p><Link to="/contact" className="inline-block mt-4 text-purple-700 font-medium hover:underline">Discuss your project →</Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-12">What Clients Say</h2>
            <div className="bg-gray-50 p-8 md:p-12 rounded-lg relative">
              <div className="text-center">
                <p className="text-lg text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <p className="font-semibold text-gray-900">
                  {testimonials[currentTestimonial].author}
                </p>
                <p className="text-sm text-gray-600">{testimonials[currentTestimonial].role}</p>
              </div>
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="px-4 py-2 bg-primary text-white hover:opacity-90 rounded-md transition-opacity"
                >
                  Previous
                </button>
                <button
                  onClick={nextTestimonial}
                  className="px-4 py-2 bg-secondary text-white hover:opacity-90 rounded-md transition-opacity"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section with Internal Links */}
        <section className="bg-gradient-to-br from-teal-50 to-pink-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-gray-700 mb-8">
              Let's discuss your project and create something amazing together. I'm here to help 
              bring your vision to life with custom digital solutions tailored to your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-lg hover:shadow-lg transition-shadow font-medium"
              >
                Start a Project
              </Link>
              <Link
                to="/portfolio"
                className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg hover:shadow-lg transition-shadow font-medium"
              >
                View My Work
              </Link>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-300">
              <p className="text-gray-600 mb-4">
                Interested in other offerings? Check out my <Link to="/licensing" className="text-primary underline hover:text-secondary">original music for licensing</Link> or read about creative processes and industry insights on my <Link to="/blog" className="text-primary underline hover:text-secondary">blog</Link>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
