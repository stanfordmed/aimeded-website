import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronLeft, ChevronRight, Video, FileText, Cpu, Zap, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const features = [
  { icon: Video, title: "Keynote: Applied Intelligence", desc: "Laurah Turner, PhD (University of Cincinnati) delivers the keynote at the 2026 AI in Medical Education Symposium.", link: "/learn", tag: "Video", external: "https://www.youtube.com/watch?v=SyH5oayZ7F0&list=PLB1ySg2JCa5A&index=2" },
  { icon: Zap, title: "Debate: Should GME Trainees Be Using Ambient Scribes?", desc: "Tracy Rydel, MD and Leonardo Aliaga, MD argue both sides, moderated by Bethel Mieso, MD, at the 2026 Symposium.", link: "/learn", tag: "Video", external: "https://www.youtube.com/watch?v=83w5dfRJ5To&list=PLB1ySg2JCa5A&index=6" },
  { icon: Cpu, title: "Stanford's AI Curriculum: Structure, Touchpoints & Open-Access Tools", desc: "Aydin Zahedivash, MD, MBA · Vishnu Ravi, MD · Shivam Vedak, MD, MBA walk through Stanford's AI curriculum at the 2026 Symposium.", link: "/learn", tag: "Video", external: "https://www.youtube.com/watch?v=JbToGfa68DQ&list=PLB1ySg2JCa5A&index=4" },
  { icon: FileText, title: "Using AI to Learn Medicine", desc: "A session for first-year Stanford medical students on using AI to enhance learning and clinical reasoning responsibly.", link: "/learn", tag: "Document", external: "https://med.stanford.edu/content/dam/sm/ai-in-meded/documents/Using%20AI%20to%20Learn%20Medicine_September%202025.pdf" },
  { icon: Wrench, title: "AI in Clinical Practice: A Curriculum", desc: "An evidence-informed, modular curriculum outline providing foundational knowledge, clinical integration skills, and ethical-legal frameworks.", link: "/learn", tag: "Document", external: "https://med.stanford.edu/content/dam/sm/ai-in-meded/documents/AI%20Curriculum--Module%20List.pdf" },
];

const FeaturedCarousel = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24" ref={ref}>
      <div className="container">
        <div className={`flex items-end justify-between mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-white/70 mb-3">Featured</p>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">Programs & Resources</h2>
          </div>
        </div>

        <div className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <div className="relative">
              <CarouselContent className="-ml-4">
                {features.map((f, i) => (
                  <CarouselItem key={i} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                    <Card className="group h-full border-0 transition-all duration-300 overflow-hidden" style={{ backgroundColor: '#67AFD2' }}>
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white">
                            <f.icon className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/20 text-white">{f.tag}</span>
                        </div>
                        <h3 className="text-lg font-semibold mb-2 font-serif text-white">{f.title}</h3>
                        <p className="text-sm text-white/80 leading-relaxed flex-1">{f.desc}</p>
                        <Link to={f.link} className="inline-flex items-center gap-2 text-sm font-medium text-white mt-4 group-hover:gap-3 transition-all">
                          Learn more <ArrowRight className="h-4 w-4" />
                        </Link>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute -left-5 top-1/2 -translate-y-1/2 h-24 w-8 rounded-md bg-white/15 border-0 text-white hover:bg-white/25 backdrop-blur-sm" />
              <CarouselNext className="absolute -right-5 top-1/2 -translate-y-1/2 h-24 w-8 rounded-md bg-white/15 border-0 text-white hover:bg-white/25 backdrop-blur-sm" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCarousel;
