import { BrutalButton } from "@/components/BrutalButton";
import { Link } from "wouter";

const ARTISTS = [
  {
    id: "hector",
    name: "HECTOR",
    role: "FOUNDER / TRADITIONAL SPECIALIST",
    bio: "Started tattooing out of a garage 10 years ago. Bold lines, heavy saturation, no bullshit. Built this shop to keep the culture alive.",
    image: "https://images.unsplash.com/photo-1534015694380-60b69992383f?w=800&q=80",
    ig: "@hector_inks"
  },
  {
    id: "mark",
    name: "MARK",
    role: "BLACKWORK / PIERCING MASTER",
    bio: "Obsessed with geometry and dark arts. If it's black and hurts, Mark is your guy. Certified piercer with 5 years experience.",
    image: "https://images.unsplash.com/photo-1542385151-efd9000785a0?w=800&q=80",
    ig: "@mark_dark_art"
  }
];

export default function Artists() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-16">
      <h1 className="text-6xl md:text-8xl font-black mb-16 uppercase tracking-tighter border-b-8 border-accent pb-4 text-center md:text-left">
        THE CREW.
      </h1>

      <div className="space-y-24">
        {ARTISTS.map((artist, index) => (
          <div 
            key={artist.id} 
            className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
          >
            {/* Image */}
            <div className="w-full md:w-1/2">
              <div className="relative border-4 border-foreground p-2 bg-muted">
                <div className="absolute inset-0 bg-accent translate-x-4 translate-y-4 -z-10 border-4 border-foreground"></div>
                <img 
                  src={artist.image} 
                  alt={artist.name} 
                  className="w-full aspect-square object-cover grayscale contrast-125"
                />
              </div>
            </div>

            {/* Info */}
            <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
              <div>
                <h2 className="text-5xl md:text-7xl font-black text-foreground mb-2">{artist.name}</h2>
                <p className="font-display text-2xl text-accent font-bold tracking-widest">{artist.role}</p>
              </div>
              
              <p className="font-sans text-xl font-medium leading-relaxed bg-foreground text-background p-6 border-l-8 border-accent shadow-stamped-white">
                {artist.bio}
              </p>
              
              <div className="font-display text-xl font-bold uppercase pt-4 flex flex-wrap gap-4 items-center">
                <span className="bg-muted px-4 py-2 border-2 border-foreground">{artist.ig}</span>
                <Link href="/book">
                  <BrutalButton>BOOK {artist.name}</BrutalButton>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
