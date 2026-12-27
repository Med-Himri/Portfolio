// import { Button } from "@/components/Button";
// import {
//   ArrowRight,
//   ChevronDown,
//   Github,
//   Linkedin,
//   Twitter,
//   Download,
// } from "lucide-react";
// import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

// const skills = [
//   "Python",
//   "Pandas",
//   "NumPy",
//   "SQL",
//   "Power BI",
//   "Tableau",
//   "Excel",
//   "Scikit-learn",
//   "TensorFlow",
//   "Keras",
//   "Matplotlib",
//   "Seaborn",
//   "Plotly",
//   "Jupyter",
//   "VS Code",
//   "Linux",
//   "Random Forest",
//   "Supabase",
//   "PostgreSQL",
//   "Chart.js",
//   "Next.js",
//   "React",
//   "Node.js",
//   "MongoDB",
//   "FastAPI",
//   "Git",
// ];

// // Fixed, pre-computed positions for the drifting background dots — computed
// // once at module load (not with Math.random() during render, which React
// // treats as an impure/unstable render).
// function seededRandom(seed) {
//   const x = Math.sin(seed) * 10000;
//   return x - Math.floor(x);
// }

// const driftDots = Array.from({ length: 30 }, (_, i) => ({
//   left: seededRandom(i * 12.9898) * 100,
//   top: seededRandom(i * 78.233) * 100,
//   duration: 15 + seededRandom(i * 37.719) * 20,
//   delay: seededRandom(i * 4.671) * 5,
// }));

// export const Hero = () => {
//   return (
//     <section className="relative min-h-screen flex items-center overflow-hidden">
//       {/* Data grid texture — signature background element */}
//       <div className="absolute inset-0 data-grid pointer-events-none" />
//       {/* Drifting accent dots */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {driftDots.map((dot, i) => (
//           <div
//             key={i}
//             className="absolute w-1.5 h-1.5 rounded-full bg-primary opacity-50"
//             style={{
//               left: `${dot.left}%`,
//               top: `${dot.top}%`,
//               animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
//               animationDelay: `${dot.delay}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Content */}
//       <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Left Column - Text Content */}
//           <div className="space-y-8">
//             <div className="animate-fade-in">
//               <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
//                 <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
//                 Data Analyst
//               </span>
//             </div>

//             {/* Headline */}
//             <div className="space-y-4">
//               <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
//                 Turning <span className="text-primary glow-text">messy data</span>
//                 <br />
//                 into decisions with
//                 <br />
//                 <span className="font-serif italic font-normal text-white">
//                   clarity.
//                 </span>
//               </h1>
//               <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
//                 Hi, I'm Mohamed Himri a data analyst who also builds
//                 predictive models when the problem calls for it. I clean,
//                 model, and visualize data so teams can act on it with
//                 confidence.
//               </p>
//             </div>

//             {/* CTAs */}
//             <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
//               <Button size="lg">
//                 <a href="#contact">Contact Me</a>
//                 <ArrowRight className="w-5 h-5" />
//               </Button>
              
//             </div>
//           </div>
//           {/* Right Column - Profile Image */}
//           <div className="relatice animate-fade-in animation-delay-300">
//             {/* Profile Image */}
//             <div className="relative max-w-md mx-auto">
//               <div
//                 className="absolute inset-0 
//               rounded-3xl bg-linear-to-br 
//               from-primary/30 via-transparent 
//               to-primary/10 blur-2xl animate-pulse"
//               />
//               <div className="relative glass rounded-3xl p-2 glow-border">
//                 <img
//                   src="/profile-photo.jfif"
//                   alt="Med"
//                   className="w-full aspect-4/5 object-cover rounded-2xl"
//                 />

//                 {/* Floating Badge */}
//                 <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
//                   <div className="flex items-center gap-3">
//                     <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
//                     <span className="text-sm font-medium">
//                       Available for work
//                     </span>
//                   </div>
//                 </div>
//                 {/* Stats Badge */}
//                 <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
//                   <div className="text-2xl font-bold text-primary">MSc</div>
//                   <div className="text-xs text-muted-foreground">
//                     Data Science
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         Skills Section
//         <div className="mt-20 animate-fade-in animation-delay-600">
//           <p className="text-sm text-muted-foreground mb-6 text-center">
//             Technologies I work with
//           </p>
//           <div className="relative overflow-hidden">
//             <div
//               className="absolute left-0 top-0 bottom-0 w-32
//              bg-linear-to-r from-background to-transparent z-10"
//             />
//             <div
//               className="absolute right-0 top-0 bottom-0 w-32
//              bg-linear-to-l from-background to-transparent z-10"
//             />
//             <div className="flex animate-marquee">
//               {[...skills, ...skills].map((skill, idx) => (
//                 <div key={idx} className="shrink-0 px-8 py-4">
//                   <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
//                     {skill}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 
//       animate-fade-in animation-delay-800"
//       >
//         <a
//           href="#about"
//           className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
//         >
//           <span className="text-xs uppercase tracking-wider">Scroll</span>
//           <ChevronDown className="w-6 h-6 animate-bounce" />
//         </a>
//       </div>
//     </section>
//   );
// };

import { Button } from "@/components/Button";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { TiltCard } from "@/components/TiltCard";
import { Hero3DBackground, SkillOrbit3D } from "@/components/three/Lazy3D";

const skills = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "REST API",
  "Git",
  "VS Code",
  "Linux",
  "Chart.js",
  "FastAPI",
  "Python",
  "Pandas",
  "NumPy",
  "SQL",
  "Power BI",
  "Tableau",
  "Excel",
  "Scikit-learn",
  "TensorFlow",
  "Keras",
  "Matplotlib",
  "Seaborn",
  "Plotly",
  "Jupyter",
  "Random Forest",
];

// Fixed, pre-computed positions for the drifting background dots — computed
// once at module load (not with Math.random() during render, which React
// treats as an impure/unstable render).
function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const driftDots = Array.from({ length: 30 }, (_, i) => ({
  left: seededRandom(i * 12.9898) * 100,
  top: seededRandom(i * 78.233) * 100,
  duration: 15 + seededRandom(i * 37.719) * 20,
  delay: seededRandom(i * 4.671) * 5,
}));

const DriftDots = () =>
  driftDots.map((dot, i) => (
    <div
      key={i}
      className="absolute w-1.5 h-1.5 rounded-full bg-primary opacity-50"
      style={{
        left: `${dot.left}%`,
        top: `${dot.top}%`,
        animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
        animationDelay: `${dot.delay}s`,
      }}
    />
  ));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Data grid texture — signature background element */}
      <div className="absolute inset-0 data-grid pointer-events-none" />
      {/* 3D particle field and floating shapes; the drifting dots stay as the
          fallback for browsers without WebGL */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Hero3DBackground fallback={<DriftDots />} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Full-Stack Developer
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Building <span className="text-primary glow-text">full-stack products</span>
                <br />
                from idea to
                <br />
                <span className="font-serif italic font-normal text-white">
                  deployment.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Mohamed Himri, a full-stack developer building SaaS
                platforms and e-commerce systems end-to-end — frontend,
                backend, and database. I also bring a Data Science
                background for projects that need analytical depth.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg">
                <a href="#contact">Contact Me</a>
                <ArrowRight className="w-5 h-5" />
              </Button>
              
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image, with the 3D skill rings orbiting around it */}
            <div className="relative max-w-md mx-auto">
              <SkillOrbit3D skills={skills} />
              <div
                className="absolute inset-0 
              rounded-3xl bg-linear-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <TiltCard className="rounded-3xl" max={12}>
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile-photo.jfif"
                  alt="Med"
                  className="w-full aspect-4/5 object-cover rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">MSc</div>
                  <div className="text-xs text-muted-foreground">
                    Data Science
                  </div>
                </div>
              </div>
              </TiltCard>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-linear-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-linear-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};