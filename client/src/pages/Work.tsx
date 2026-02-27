import { useState } from "react";

const WORK_ITEMS = [
  { id: 1, category: "Traditional", img: "https://i.postimg.cc/5ysHVgKF/457499240-861837175511161-7211994895514726891-n.jpg", height: "h-96" },
  { id: 2, category: "Blackwork", img: "https://i.postimg.cc/vT01sh29/465699834-1070122814415036-802190095563266836-n.jpg", height: "h-72" },
  { id: 3, category: "Traditional", img: "https://i.postimg.cc/zD7HKDzk/465830207-969400125211119-6721465550327456203-n.jpg", height: "h-[30rem]" },
  { id: 4, category: "Realism", img: "https://i.postimg.cc/J7xHZ7rx/465979436-847919207424176-7603297577400983418-n.jpg", height: "h-80" },
  { id: 5, category: "Blackwork", img: "https://i.postimg.cc/kMsRKMJp/465985505-524558247141246-8587230821928519098-n.jpg", height: "h-96" },
  { id: 6, category: "Traditional", img: "https://i.postimg.cc/xj5NMjfF/466542623-865193022122324-8919790459005431792-n.jpg", height: "h-[28rem]" },
  { id: 7, category: "Realism", img: "https://i.postimg.cc/CM7nkMh2/466585004-2030225930761079-218512164746067647-n.jpg", height: "h-80" },
  { id: 8, category: "Blackwork", img: "https://i.postimg.cc/L4DgL497/467165143-8718472144913866-4614060359827564770-n.jpg", height: "h-96" },
  { id: 9, category: "Traditional", img: "https://i.postimg.cc/05nKD55q/467259491-1295807688451240-6501333346559282128-n.jpg", height: "h-72" },
  { id: 10, category: "Realism", img: "https://i.postimg.cc/FFpk3FFX/468948090-3882901378705173-105584613304617783-n.jpg", height: "h-[30rem]" },
  { id: 11, category: "Blackwork", img: "https://i.postimg.cc/h4sQT44F/469948535-1827166278035411-7934666322624953934-n.jpg", height: "h-80" },
  { id: 12, category: "Traditional", img: "https://i.postimg.cc/RCdJKCC5/471932365-520493891025319-5611079160372569800-n.jpg", height: "h-96" },
  { id: 13, category: "Realism", img: "https://i.postimg.cc/3r10mrr8/474112901-480880208079538-6323482742601008465-n.jpg", height: "h-72" },
  { id: 14, category: "Blackwork", img: "https://i.postimg.cc/G3KTG33r/476670022-1020012149969818-2683582248674634290-n.jpg", height: "h-[28rem]" },
  { id: 15, category: "Traditional", img: "https://i.postimg.cc/SQdYCQQm/480422771-1794795344708461-8158349266318224730-n.jpg", height: "h-80" },
  { id: 16, category: "Realism", img: "https://i.postimg.cc/QNmK1NNM/482684218-2200431467079723-4013284446304656328-n.jpg", height: "h-96" },
  { id: 17, category: "Blackwork", img: "https://i.postimg.cc/285bwp3f/484478391-1179535344084716-3387179492869047923-n.jpg", height: "h-72" },
  { id: 18, category: "Traditional", img: "https://i.postimg.cc/BQvLgWtJ/497763690-1215529100012896-1612277322106847580-n.jpg", height: "h-[30rem]" },
  { id: 19, category: "Realism", img: "https://i.postimg.cc/4N375Cns/497789317-1413081859874966-324465023986661868-n.jpg", height: "h-80" },
  { id: 20, category: "Blackwork", img: "https://i.postimg.cc/qM7hLfgJ/497947708-3872163743044758-7521756645215208946-n.jpg", height: "h-96" },
  { id: 21, category: "Traditional", img: "https://i.postimg.cc/Prqp4GNt/503125750-1254119300047493-7532494655104175511-n.jpg", height: "h-72" },
  { id: 22, category: "Realism", img: "https://i.postimg.cc/7YLGVvbP/503266304-972736408105469-2085467048551817542-n.jpg", height: "h-[28rem]" },
  { id: 23, category: "Blackwork", img: "https://i.postimg.cc/VLNrRy5d/503408891-1701017420514687-7824544218654599871-n.jpg", height: "h-80" },
  { id: 24, category: "Traditional", img: "https://i.postimg.cc/vHmgzRD4/503605919-2096920964135339-7452376700676827381-n.jpg", height: "h-96" },
  { id: 25, category: "Realism", img: "https://i.postimg.cc/KvYkNX4k/503738359-3962700113998852-2558657839259653978-n.jpg", height: "h-72" },
  { id: 26, category: "Blackwork", img: "https://i.postimg.cc/xTdJRrqK/503801041-4202479533332087-750879556342683769-n.jpg", height: "h-[30rem]" },
  { id: 27, category: "Traditional", img: "https://i.postimg.cc/9FfRp3zZ/503869510-710413738137181-5499717421540975798-n.jpg", height: "h-80" },
  { id: 28, category: "Realism", img: "https://i.postimg.cc/YqSG3cjN/504242329-707509548491899-8736205227504110526-n.jpg", height: "h-96" },
  { id: 29, category: "Blackwork", img: "https://i.postimg.cc/7YLGVvbn/504441762-1553560472230793-8184455692827938199-n.jpg", height: "h-72" },
  { id: 30, category: "Traditional", img: "https://i.postimg.cc/KvYkNX45/504492581-729087046168360-3014451887462048956-n.jpg", height: "h-[28rem]" },
  { id: 31, category: "Realism", img: "https://i.postimg.cc/FsnfCPJd/504492581-729087046168360-3014451887462048956-n(1).jpg", height: "h-80" },
  { id: 32, category: "Blackwork", img: "https://i.postimg.cc/QxnBY6WK/505154449-1241334700977389-4854200240879403530-n.jpg", height: "h-96" },
  { id: 33, category: "Traditional", img: "https://i.postimg.cc/5NkHKPFL/506298950-1632202300822406-4849459645749010876-n.jpg", height: "h-72" },
  { id: 34, category: "Realism", img: "https://i.postimg.cc/TYHyNkWn/516271788-737505952472109-4328466309245977590-n(1).jpg", height: "h-[30rem]" },
  { id: 35, category: "Blackwork", img: "https://i.postimg.cc/wTbt4Wsc/531412373-1687840868543129-304954161940979987-n.jpg", height: "h-80" },
  { id: 36, category: "Traditional", img: "https://i.postimg.cc/c45KkD8T/531887679-2389038331490680-4359927606020429983-n.jpg", height: "h-96" },
  { id: 37, category: "Realism", img: "https://i.postimg.cc/ZKD9sfyV/535848865-1989483624919797-2893061726259449177-n.jpg", height: "h-72" },
  { id: 38, category: "Blackwork", img: "https://i.postimg.cc/15Yg7WNY/539497713-1653028942045453-8853337240038888872-n.jpg", height: "h-[28rem]" },
  { id: 39, category: "Traditional", img: "https://i.postimg.cc/CL6ZrvfW/539566873-18525490357048092-2892818328006270315-n.webp", height: "h-80" },
  { id: 40, category: "Realism", img: "https://i.postimg.cc/3JbyfLDz/542512648-784368680903799-3765494082353844798-n.jpg", height: "h-96" },
  { id: 41, category: "Blackwork", img: "https://i.postimg.cc/X7DZ12CM/542871839-24624465593849765-5683201427791419958-n.jpg", height: "h-72" },
  { id: 42, category: "Traditional", img: "https://i.postimg.cc/mgzPvQQp/549241152-18529128424048092-2540969156252759590-n.jpg", height: "h-[30rem]" },
  { id: 43, category: "Realism", img: "https://i.postimg.cc/kg620xx0/568924039-838127579170351-5393923700597211614-n.jpg", height: "h-80" },
  { id: 44, category: "Blackwork", img: "https://i.postimg.cc/3x4ksgXQ/611275636-861046116545488-1326114837760020989-n.jpg", height: "h-96" },
  { id: 45, category: "Traditional", img: "https://i.postimg.cc/13n8kpGZ/628379915-2015171892375192-6027464390858326205-n(1).jpg", height: "h-72" },
];

const FILTERS = ["All", "Traditional", "Blackwork", "Realism"];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = activeFilter === "All" 
    ? WORK_ITEMS 
    : WORK_ITEMS.filter(item => item.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 py-16">
      <h1 className="text-6xl md:text-8xl font-black mb-4 uppercase tracking-tighter border-b-8 border-foreground pb-4">
        THE WORK.
      </h1>
      
      {/* FILTERS */}
      <div className="flex flex-wrap gap-4 my-12">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`
              font-display font-bold text-xl px-6 py-2 border-2 border-foreground transition-all
              ${activeFilter === filter 
                ? "bg-foreground text-background shadow-stamped-white" 
                : "bg-transparent text-foreground hover:bg-accent hover:border-accent hover:text-white"
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* MASONRY GRID (CSS Columns) */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
        {filteredItems.map((item) => (
          <div 
            key={item.id} 
            className={`relative group border-4 border-foreground break-inside-avoid overflow-hidden bg-muted`}
          >
            <img 
              src={item.img} 
              alt={item.category} 
              className={`w-full ${item.height} object-cover transition-all duration-500 hover:scale-105`}
              loading="lazy"
              style={{ imageRendering: 'high-quality' }}
            />
            {/* Overlay label */}
            <div className="absolute top-4 left-4 bg-background text-foreground border-2 border-foreground px-3 py-1 font-display font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity translate-y-[-10px] group-hover:translate-y-0">
              {item.category}
            </div>
          </div>
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="py-20 text-center border-4 border-dashed border-foreground/30">
          <p className="font-display text-4xl text-muted-foreground uppercase">Nothing to show right now.</p>
        </div>
      )}
    </div>
  );
}
