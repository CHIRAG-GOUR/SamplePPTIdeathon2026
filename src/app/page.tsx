"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Users,
  Target,
  Zap,
  TrendingUp,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Monitor,
  Smartphone,
  CheckCircle,
  BarChart,
  Lightbulb,
  Globe,
  Settings,
  DollarSign,
  PieChart,
  Database,
  Link,
  GitBranch,
  Video,
  FileText,
  Maximize,
  Minimize,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import Image from "next/image";

// Simple reusable animation variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Presentation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const totalSlides = 8;
  const isScrolling = useRef(false);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const scrollToSlide = useCallback((index: number) => {
    if (containerRef.current && index >= 0 && index < totalSlides) {
      isScrolling.current = true;
      const slideWidth = containerRef.current.clientWidth;
      containerRef.current.scrollTo({
        left: slideWidth * index,
        behavior: "smooth",
      });
      setCurrentSlide(index);
      setTimeout(() => {
        isScrolling.current = false;
      }, 600); // Wait for scroll animation to finish
    }
  }, [totalSlides]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        scrollToSlide(currentSlide + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        scrollToSlide(currentSlide - 1);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (isScrolling.current) return;
      if (Math.abs(e.deltaY) > 20 || Math.abs(e.deltaX) > 20) {
        if (e.deltaY > 0 || e.deltaX > 0) {
          scrollToSlide(currentSlide + 1);
        } else {
          scrollToSlide(currentSlide - 1);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [currentSlide, scrollToSlide]);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-brand-light font-sans text-slate-900">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-grid-pattern opacity-40 pointer-events-none" />
      
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ x: [0, 50, 0, -50, 0], y: [0, -50, 0, 50, 0], scale: [1, 1.1, 1, 1.1, 1] }} 
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }} 
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-blue-200/40 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, -60, 0, 60, 0], y: [0, 60, 0, -60, 0], scale: [1, 1.2, 1, 1.2, 1] }} 
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }} 
          className="absolute top-[10%] -right-[10%] w-[50%] h-[70%] bg-orange-200/40 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, 40, 0, -40, 0], y: [0, 40, 0, -40, 0], scale: [1, 1.1, 1, 1.1, 1] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }} 
          className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] bg-indigo-200/30 rounded-full blur-[120px]" 
        />
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-white/70 pointer-events-none" />

      {/* Main slides container */}
      <div 
        ref={containerRef}
        className="relative z-10 flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
        style={{ scrollBehavior: 'smooth' }}
      >
        {/* Slide 1: Cover */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12">
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="space-y-6"
            >
              <div className="inline-block px-4 py-2 bg-amber-100 text-amber-600 rounded-full font-semibold tracking-wide text-sm mb-4">
                IDEATHON 2026
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-slate-900">
                [Project Title]
              </h1>
              <p className="text-xl text-slate-600 font-medium">(Optional) Team Logo or Project Tagline</p>
              
              <div className="pt-8 border-t border-slate-200 mt-8 space-y-2">
                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">[Team Name]</p>
                <div className="flex flex-wrap gap-4 text-slate-800 font-medium mb-2">
                  <span className="flex items-center gap-2"><Users size={18} className="text-brand-orange"/> Team Member 1</span>
                  <span className="flex items-center gap-2"><Users size={18} className="text-brand-orange"/> Team Member 2</span>
                  <span className="flex items-center gap-2"><Users size={18} className="text-brand-orange"/> Team Member 3</span>
                </div>
                <p className="text-sm text-slate-500 mt-2">[School Name] • [Grade & Section]</p>
                
                <div className="bg-orange-50 text-orange-800 p-4 rounded-xl text-sm border border-orange-100 mt-6 inline-block">
                  <strong>Tip:</strong> Choose a creative project name that reflects your innovation.
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={slideLeft}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-slate-200 border-4 border-white"
            >
              <Image 
                src="/images/slide1.png" 
                alt="Students presenting prototype" 
                fill 
                className="object-cover"
                unoptimized
              />
            </motion.div>
          </div>
        </section>

        {/* Slide 2: Problem Statement */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12 relative">
           <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />
           
           <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-2">Problem Statement</h2>
                <p className="text-xl text-brand-blue font-semibold mb-4">What Problem Are You Solving?</p>
                <div className="w-16 h-2 bg-brand-orange rounded-full mb-6"></div>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Clearly explain the real-world problem.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <Target className="text-brand-blue mb-3" size={24} />
                  <p className="text-sm text-slate-700 font-medium">Who is affected by this problem?</p>
                </div>
                <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <Globe className="text-brand-orange mb-3" size={24} />
                  <p className="text-sm text-slate-700 font-medium">Where and when does this problem occur?</p>
                </div>
                <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <ShieldCheck className="text-green-500 mb-3" size={24} />
                  <p className="text-sm text-slate-700 font-medium">Why is it an important issue? What happens if not solved?</p>
                </div>
                <div className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100">
                  <BarChart className="text-purple-500 mb-3" size={24} />
                  <p className="text-sm text-slate-700 font-medium">Facts, statistics, survey results, or observations.</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={slideLeft}
              className="space-y-6"
            >
               <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video bg-slate-200 border-4 border-white mb-6">
                <Image 
                  src="/images/slide2.png" 
                  alt="Students discussing problem" 
                  fill 
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="bg-brand-blue text-white p-6 rounded-2xl shadow-lg">
                <p className="text-blue-100 font-medium text-sm">Remember:</p>
                <h4 className="text-xl font-bold mt-2">A strong solution starts with a clearly defined problem.</h4>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Slide 3: Proposed Solution */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12">
          <div className="max-w-6xl w-full flex flex-col justify-center h-full z-10">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="mb-8 text-center"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Proposed Solution</h2>
              <p className="text-xl text-brand-orange font-semibold mb-4">How Does Your Solution Work?</p>
              <div className="w-16 h-2 bg-brand-blue rounded-full mx-auto mb-4"></div>
              <p className="text-slate-600">Explain your innovation in a simple and logical manner.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={fadeUp}
                className="relative rounded-3xl overflow-hidden shadow-xl aspect-square md:aspect-auto md:h-[500px] bg-slate-200 border-4 border-white"
              >
                <Image 
                  src="/images/slide3.png" 
                  alt="Students building prototype" 
                  fill 
                  className="object-cover"
                  unoptimized
                />
              </motion.div>

              <motion.div 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={slideLeft}
                className="space-y-6"
              >
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Lightbulb className="text-brand-orange" /> Solution Overview
                  </h3>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                    <li>Your solution in one or two sentences.</li>
                    <li>Key features of your product/service.</li>
                    <li>Technology or materials used.</li>
                    <li>Benefits of your solution.</li>
                    <li>How is your idea better than existing solutions?</li>
                  </ul>
                </div>

                {/* Flow Diagram */}
                <div className="flex flex-col space-y-3 relative">
                   <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-slate-200"></div>
                   
                   <div className="flex items-center gap-4 relative z-10">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-brand-blue shrink-0 shadow-sm border-2 border-white">
                        <Settings size={20} />
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex-grow">
                        <h4 className="font-bold text-slate-800">Working Process</h4>
                        <p className="text-sm text-slate-500">Step-by-step working of your prototype. Diagram, flowchart, or sketch.</p>
                      </div>
                   </div>

                   <div className="flex items-center gap-4 relative z-10">
                      <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange shrink-0 shadow-sm border-2 border-white">
                        <Monitor size={20} />
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex-grow">
                        <h4 className="font-bold text-slate-800">Bonus</h4>
                        <p className="text-sm text-slate-500">Mention future improvements you would like to add.</p>
                      </div>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Slide 4: Feasibility Analysis */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12 relative">
          <div className="max-w-6xl w-full z-10 flex flex-col justify-center h-full">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="mb-12 text-center"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Feasibility Analysis</h2>
              <p className="text-xl text-brand-orange font-semibold mb-4">Can Your Idea Be Built?</p>
              <div className="w-16 h-2 bg-brand-blue rounded-full mx-auto mb-4"></div>
              <p className="text-slate-600">Show why your idea is practical and achievable.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <Rocket className="text-brand-blue mb-4" size={40} />
                <h3 className="text-xl font-bold mb-4">Requirements</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Technology required</li>
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Materials or components needed</li>
                </ul>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <ShieldCheck className="text-brand-orange mb-4" size={40} />
                <h3 className="text-xl font-bold mb-4">Time & Cost</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Estimated prototype cost</li>
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Time required to build it</li>
                </ul>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <TrendingUp className="text-purple-500 mb-4" size={40} />
                <h3 className="text-xl font-bold mb-4">Impact & Challenges</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Safety and environmental impact</li>
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Challenges you may face</li>
                  <li className="flex items-start gap-2"><CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5"/> Why is your idea realistic?</li>
                </ul>
              </motion.div>
            </div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-8 bg-blue-50 text-blue-800 p-4 rounded-xl text-center text-sm border border-blue-100 max-w-2xl mx-auto z-10">
                <strong>Tip:</strong> Feasibility means checking whether your idea can actually be created and used successfully.
            </motion.div>
          </div>
        </section>

        {/* Slide 5: Marketing Strategy */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12 relative">
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={slideLeft}
              className="order-2 md:order-1 relative rounded-3xl overflow-hidden shadow-xl aspect-square bg-slate-200 border-4 border-white"
            >
              <Image 
                src="/images/slide4.png" 
                alt="Marketing presentation" 
                fill 
                className="object-cover"
                unoptimized
              />
            </motion.div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="order-1 md:order-2 space-y-6"
            >
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-2">Marketing Strategy</h2>
                <p className="text-xl text-brand-blue font-semibold mb-4">Who Will Use Your Product?</p>
                <div className="w-16 h-2 bg-brand-orange rounded-full mb-4"></div>
                <p className="text-slate-600">Explain how you will reach your customers.</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 items-start bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-brand-blue shrink-0">
                    <Target size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Target Audience</h3>
                    <p className="text-sm text-slate-600">Who are your customers? (Students, Parents, Schools, Hospitals, Businesses, Senior Citizens, etc.)</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-brand-orange shrink-0">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">MVP & USP</h3>
                    <p className="text-sm text-slate-600"><strong>MVP:</strong> Simplest version. What features in v1? What added later?<br/><strong>USP:</strong> What makes your product unique compared to others?</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Channels & Customer Value</h3>
                    <p className="text-sm text-slate-600">How will people know? (Social, Website, Retail, Events). Why will they choose it? How does it make their life easier?</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Slide 6: Financial Plan */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12 relative">
          <div className="max-w-6xl w-full z-10 flex flex-col justify-center h-full">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="mb-8 text-center"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Financial Plan</h2>
              <p className="text-xl text-brand-blue font-semibold mb-4">Can Your Idea Become a Business?</p>
              <div className="w-16 h-2 bg-brand-orange rounded-full mx-auto mb-4"></div>
              <p className="text-slate-600">Show the financial side of your innovation.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2"><DollarSign className="text-green-500" /> Cost & Profit</h3>
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                      <span className="text-slate-800 font-bold block mb-1">Estimated Prototype Cost</span>
                      <span className="text-sm text-slate-600">Materials, Manufacturing, Packaging, Other expenses</span>
                    </div>
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                      <span className="text-slate-800 font-bold block mb-1">Selling Price & Profit</span>
                      <span className="text-sm text-slate-600">How much will one product cost?<br/>Profit = Selling Price − Cost Price</span>
                    </div>
                  </div>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideLeft} className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2"><PieChart className="text-brand-orange" /> Revenue Model</h3>
                  <p className="text-sm text-slate-600">How will your business earn money?<br/>Examples: Product Sales, Subscription, Service Charges, Licensing, Advertising</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2"><BarChart className="text-purple-500" /> KPI (Key Performance Indicators)</h3>
                  <p className="text-sm text-slate-600">Numbers that measure your business success.<br/>Examples: Products Sold, Number of Users, Revenue Earned, Customer Satisfaction, Schools Reached</p>
                </div>
              </motion.div>
            </div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-8 bg-green-50 text-green-800 p-4 rounded-xl text-center text-sm border border-green-100 max-w-2xl mx-auto z-10">
                <strong>Tip:</strong> Judges like ideas that are both innovative and financially sustainable.
            </motion.div>
          </div>
        </section>

        {/* Slide 7: Supporting Resources */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12 relative">
          <div className="max-w-6xl w-full z-10">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="mb-10 text-center"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Supporting Resources</h2>
              <p className="text-xl text-brand-orange font-semibold mb-4">Show Your Extra Work</p>
              <div className="w-16 h-2 bg-brand-blue rounded-full mx-auto mb-4"></div>
              <p className="text-slate-600 max-w-2xl mx-auto">If you have created anything additional, include it here.</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Globe, title: "Website", bg: "bg-blue-50", color: "text-blue-500" },
                { icon: Smartphone, title: "Mobile App", bg: "bg-purple-50", color: "text-purple-500" },
                { icon: FileText, title: "Research Report", bg: "bg-green-50", color: "text-green-500" },
                { icon: BarChart, title: "Survey Results", bg: "bg-yellow-50", color: "text-yellow-500" },
                { icon: Video, title: "Demo Video", bg: "bg-red-50", color: "text-red-500" },
                { icon: Settings, title: "CAD Design", bg: "bg-slate-100", color: "text-slate-600" },
                { icon: Rocket, title: "3D Model", bg: "bg-orange-50", color: "text-orange-500" },
                { icon: Link, title: "Drive Link", bg: "bg-indigo-50", color: "text-indigo-500" },
                { icon: GitBranch, title: "GitHub Repo", bg: "bg-slate-100", color: "text-slate-800" },
              ].map((resource, idx) => (
                <motion.div 
                  key={idx}
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true }} 
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1, transition: { delay: idx * 0.05 } }
                  }}
                  className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group flex flex-col items-center text-center"
                >
                  <div className={`w-12 h-12 rounded-full ${resource.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <resource.icon className={resource.color} size={24} />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{resource.title}</h3>
                </motion.div>
              ))}
            </div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-10 bg-blue-50 text-blue-800 p-4 rounded-xl text-center text-sm border border-blue-100 max-w-2xl mx-auto z-10">
                <strong>Tip:</strong> Add a QR Code so judges can access your work instantly.
            </motion.div>
          </div>
        </section>

        {/* Slide 8: Thank You */}
        <section className="flex-none w-full h-full snap-center flex items-center justify-center p-12 relative overflow-hidden">
          <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={fadeUp}
              className="space-y-8"
            >
              <div>
                <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight mb-2">Thank<br/>You!</h2>
                <div className="w-24 h-3 bg-brand-orange rounded-full"></div>
              </div>
              
              <div className="space-y-2 text-lg">
                <p className="text-2xl font-bold text-slate-900">[Team Name]</p>
                <p className="font-medium text-slate-700">[School Name]</p>
                <p className="text-slate-600">[Team Members]</p>
                <p className="text-slate-500">[Contact Email (Optional)]</p>
                <div className="mt-6 bg-orange-50 text-orange-800 p-4 rounded-xl text-sm border border-orange-100 inline-block">
                  <strong>Tip:</strong> End your presentation with confidence and be ready to answer the judges' questions.
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={slideLeft}
              className="flex flex-col items-center justify-center"
            >
              <div className="relative rounded-full overflow-hidden shadow-2xl w-80 h-80 md:w-96 md:h-96 border-8 border-white bg-slate-200">
                 <Image 
                  src="/images/slide1.png" 
                  alt="Team smiling" 
                  fill 
                  className="object-cover object-top"
                  unoptimized
                />
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center z-30 pointer-events-none">
        <div className="flex items-center gap-4 bg-white/80 backdrop-blur px-6 py-3 rounded-full shadow-md border border-slate-200 pointer-events-auto">
          <button
            onClick={() => scrollToSlide(currentSlide - 1)}
            disabled={currentSlide === 0}
            className={`transition-all ${currentSlide === 0 ? "opacity-30 cursor-not-allowed text-slate-400" : "hover:scale-110 text-slate-700 hover:text-brand-blue"}`}
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex gap-2 mx-2">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? "w-8 bg-brand-blue" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => scrollToSlide(currentSlide + 1)}
            disabled={currentSlide === totalSlides - 1}
            className={`transition-all ${currentSlide === totalSlides - 1 ? "opacity-30 cursor-not-allowed text-slate-400" : "hover:scale-110 text-slate-700 hover:text-brand-blue"}`}
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
          
          <div className="w-px h-6 bg-slate-300 mx-1"></div>

          <button
            onClick={toggleFullscreen}
            className="transition-all hover:scale-110 text-slate-700 hover:text-brand-blue"
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>
    </main>
  );
}
