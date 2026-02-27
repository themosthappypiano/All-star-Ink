import { Link } from "wouter";
import { BrutalButton } from "@/components/BrutalButton";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import logoPng from "@assets/ChatGPT_Image_Feb_27,_2026,_10_03_34_AM_1772186621618.png";
import vid1 from "@assets/allstarink__Instagram_photos_and_videos_1772186966431.mp4";
import vid2 from "@assets/allstarink__Instagram_photos_and_videos(1)_1772186967847.mp4";
import vid3 from "@assets/allstarink__Instagram_photos_and_videos(2)_1772186969128.mp4";
import vid4 from "@assets/allstarink__Instagram_photos_and_videos(3)_1772186970681.mp4";
import img1 from "@assets/504242329_707509548491899_8736205227504110526_n_1772187055772.jpg";
import img2 from "@assets/504492581_729087046168360_3014451887462048956_n_1772187057319.jpg";
import img3 from "@assets/516271788_737505952472109_4328466309245977590_n_1772187058531.jpg";
import img4 from "@assets/535848865_1989483624919797_2893061726259449177_n_1772187059484.jpg";

const REVIEW_IMAGES = [
  "https://i.ibb.co/svydfFRb/image.png",
  "https://i.ibb.co/rGJhrD4V/image.png", 
  "https://i.ibb.co/1tmjpk5z/image.png",
  "https://i.ibb.co/sJ112YmT/image.png",
  "https://i.ibb.co/DgTBNr1t/image.png"
];

const REVIEWS = [
  { name: "Esteban M", text: "Hands down this place is filled with talented artists. My Artist was Hannibal and his work was extraordinary. Great ink work for competitive pricing!", time: "5 years ago", image: REVIEW_IMAGES[0] },
  { name: "Gilbert Arocha", text: "My Brother recommended his Tattoo Artist that does and trust his work, Mark. This is exactly how I wanted this cover up. Mark is very dedicated to his artwork 🤜🏾💯🤛🏾", time: "2 years ago", image: "https://i.ibb.co/DgTBNr1t/image.png" },
  { name: "Ivy Almazan", text: "Hector (Hannibal) is awesome. 20+ years of experience. He is my go-to. Services: Tattoos, Tattoo design, Tattoo cover-ups & reworkings", time: "1 year ago" },
  { name: "Marie Grover", text: "Adam was amazing. Love his work. Will hopefully be going back and having him do another ink session", time: "5 years ago", image: REVIEW_IMAGES[3] },
  { name: "Heather Shoneff", text: "Hector is amazing. I will Never let anyone else tattoo me ever again. Every piece on me for the most part was done by him.", image: REVIEW_IMAGES[4] },
  { name: "Sherman Benson", text: "Best experience ever mark is an awesome artist and does amazing work pays very close attention to detail sleeve is coming out amazing" },
  { name: "Mona Valles", text: "I had the pleasure of getting work done by Malo… this dude can get down! The coloring and shading… amazing!" }
];

const BACKGROUND_MEDIA = [
  { type: 'video', src: vid1, format: 'wide' },
  { type: 'video', src: vid2, format: 'portrait' },
  { type: 'video', src: vid3, format: 'portrait' },
  { type: 'video', src: vid4, format: 'portrait' },
];

export default function Home() {
  const [currentMediaIdx, setCurrentMediaIdx] = useState(0);
  const isMobile = useIsMobile();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMediaIdx((prev) => {
        if (isMobile) {
          // On mobile, cycle through all 4 videos individually
          return (prev + 1) % 4;
        } else {
          // On desktop, use the original logic
          if (prev === 0) return 1; // From wide video to first portrait pair
          else if (prev === 1) return 2; // To second portrait pair  
          else return 0; // Back to wide video
        }
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [isMobile]);

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black border-b-4 border-foreground">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMediaIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
{isMobile ? (
              // Mobile: Show single video at a time, cycling through all 4
              <video
                src={[vid1, vid2, vid3, vid4][currentMediaIdx]}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              // Desktop: Original layout
              currentMediaIdx === 0 ? (
                // Wide video - fullscreen
                <video
                  src={vid1}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                // Portrait videos - 2 side by side with much larger gap
                <div className="w-full h-full flex gap-48 px-32">
                  <div className="flex-1 h-full flex items-center justify-center">
                    <video
                      src={currentMediaIdx === 1 ? vid2 : vid4}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 h-full flex items-center justify-center">
                    <video
                      src={currentMediaIdx === 1 ? vid3 : vid2}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full object-contain"
                    />
                  </div>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>
        
        <div className="relative z-10 text-left px-4 max-w-5xl mx-auto flex flex-col items-start">
          <div className="text-accent font-display font-black text-2xl md:text-3xl mb-4 uppercase tracking-wider">
            28 YEARS EXPERIENCE
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] text-white tracking-tighter mb-6 mix-blend-difference uppercase">
            LEGACY <br/>
            <span className="text-accent">INK.</span>
          </h1>
          <p className="font-sans font-bold text-xl md:text-3xl text-white max-w-2xl uppercase tracking-widest mb-6 border-y-2 border-white/30 py-4">
            EAST HOUSTON
          </p>
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mb-6">
            <Link href="/book" onClick={() => window.scrollTo(0, 0)}>
              <BrutalButton size="lg" className="w-full sm:w-auto">BOOK A SESSION</BrutalButton>
            </Link>
            <Link href="/work">
              <BrutalButton variant="secondary" size="lg" className="w-full sm:w-auto">VIEW THE WORK</BrutalButton>
            </Link>
          </div>
          <div className="text-white font-sans text-lg font-medium">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-accent">📍</span>
              <span>8695 Mesa Dr, Houston, TX 77028</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent">📞</span>
              <a href="tel:7136315290" className="hover:text-accent transition-colors">(713) 631-5290</a>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden whitespace-nowrap border-b-4 border-foreground py-3 bg-accent text-white flex items-center">
        <div className="animate-marquee inline-block font-display font-black text-2xl tracking-[0.2em]">
          LEGACY INK • NO COMPROMISE • HOUSTON NORTHSIDE • REAL CRAFT • ARTIST LOYALTY • WALK-IN ENERGY • STREET CULTURE • 
          LEGACY INK • NO COMPROMISE • HOUSTON NORTHSIDE • REAL CRAFT • ARTIST LOYALTY • WALK-IN ENERGY • STREET CULTURE • 
        </div>
      </div>

      {/* REVIEWS WIDGET */}
      <section className="bg-foreground text-background py-24 px-4 border-b-4 border-background overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none">
              REAL VOICES. <br/>
              <span className="text-accent">REAL INK.</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {REVIEWS.slice(0, 3).map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background text-foreground p-8 border-4 border-accent relative"
              >
                <div className="absolute -top-4 -left-4 bg-accent text-yellow-400 px-4 py-1 font-black transform -rotate-3 text-xl">
                  ★★★★★
                </div>
                {review.image && (
                  <div className="mb-4">
                    <img 
                      src={review.image} 
                      alt={`Review image by ${review.name}`}
                      className="w-full h-48 object-cover rounded border-2 border-accent"
                    />
                  </div>
                )}
                <p className="font-sans font-bold text-lg mb-6 italic">
                  "{review.text}"
                </p>
                <div className="font-display font-black text-2xl uppercase tracking-tighter">
                  — {review.name}
                </div>
                {review.time && (
                  <div className="font-sans text-sm text-accent mt-2">
                    {review.time}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          <div className="text-center">
            <a 
              href="https://www.google.com/search?client=firefox-b-lm&hs=Kx59&sca_esv=5624d16f735f65e3&hl=en-PT&sxsrf=ANbL-n4F43W0XqWyiD-i6cU1fFXss7Of7A:1772189447821&q=All+Star+Ink+Reviews&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxIxNDK3MDI1NzCxNDcwMjA0sjQxMtzAyPiKUcQxJ0chuCSxSMEzL1shKLUsM7W8eBErVmEA1ZpUdUkAAAA&rldimm=12782570497020129421&tbm=lcl&sa=X&ved=2ahUKEwi0iYyUwPmSAxVI0wIHHUmANOAQ9fQKegQITBAG&biw=1920&bih=934&dpr=1#lkt=LocalPoiReviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-blue-600 text-white font-sans font-medium text-lg px-8 py-4 rounded-full hover:bg-blue-700 transition-colors shadow-lg"
            >
              <div className="flex items-center gap-2">
                <svg className="w-8 h-8" viewBox="0 0 48 48">
                  <path fill="#fbc02d" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                  <path fill="#e53935" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                  <path fill="#4caf50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
                  <path fill="#1565c0" d="M43.611,20.083L43.595,20L42,20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
                </svg>
                <div className="flex text-yellow-400">
                  ★★★★★
                </div>
              </div>
              <span>READ OUR MOST RECENT REVIEWS ON GOOGLE</span>
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="py-24 px-4 bg-accent text-white border-b-4 border-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b-4 border-white pb-6">
            <h2 className="text-5xl md:text-6xl font-black uppercase text-white">Recent Hits</h2>
            <Link href="/work" className="hidden md:block font-display text-2xl font-bold text-black hover:text-white transition-colors underline decoration-4 underline-offset-4">
              SEE ALL WORK
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[img1, img2, img3, img4].map((img, i) => (
              <div key={i} className="group relative border-4 border-white overflow-hidden cursor-pointer bg-black">
                <img 
                  src={img} 
                  alt={`Tattoo ${i}`} 
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-all duration-500" 
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="font-display font-black text-2xl text-white bg-accent px-4 py-2 border-2 border-white transform rotate-3">
                    VIEW
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <Link href="/work" className="mt-12 block md:hidden w-full">
            <BrutalButton variant="outline" className="w-full bg-white text-accent border-white hover:bg-accent hover:text-white">SEE ALL WORK</BrutalButton>
          </Link>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="py-24 px-4 bg-foreground text-background border-b-4 border-accent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none text-background">
              FIND US. <br/>
              <span className="text-accent">VISIT US.</span>
            </h2>
            <p className="font-sans text-xl font-bold text-background">
              28 YEARS SERVING EAST HOUSTON
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-accent/20 backdrop-blur-sm border-2 border-accent p-8 rounded-lg">
                <h3 className="font-display font-black text-3xl mb-6 text-accent">LOCATION & HOURS</h3>
                <div className="space-y-4 font-sans font-medium text-lg text-background">
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-xl">📍</span>
                    <div>
                      <p className="font-bold">8695 Mesa Dr</p>
                      <p>Houston, TX 77028, United States</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-xl">📞</span>
                    <a href="tel:7136315290" className="font-bold hover:text-accent transition-colors">(713) 631-5290</a>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-accent text-xl">🕒</span>
                    <div className="space-y-1 text-sm">
                      <p><span className="font-bold">Friday-Saturday:</span> 12PM - 2AM</p>
                      <p><span className="font-bold">Sunday-Thursday:</span> 12PM - 12AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-96 bg-gray-800 rounded-lg overflow-hidden border-4 border-accent">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3457.8234567890!2d-95.123456!3d29.785678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s8695+Mesa+Dr%2C+Houston%2C+TX+77028!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="hover:brightness-110 transition-all duration-300"
                title="All Star Ink Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
