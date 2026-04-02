import { Star } from "lucide-react";
import { ImageWithFallback } from "@/components/ImageWithFallback";

const testimonials = [
  {
    text: "I've often been in similar-like tools. I would say I've never seen a tool like this. I would use it again and recommend it to everyone who's job.",
    author: "Sarah Jackson",
    role: "Product Manager",
    image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    text: "JOBRA's insightful direction not only guided my job search but also sharpened my interview skills. It's a must-have for any professional looking to grow.",
    author: "Emily Wilson",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    text: "This was clearer simulator walked me through the challenges I may face during interview. I feel more confident because of this practice.",
    author: "Michael Brown",
    role: "Software Engineer",
    image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    text: "The ATS score analysis revealed gaps I never knew existed. Within 3 weeks of optimizing, I landed 4 interviews at top-tier companies.",
    author: "David Kim",
    role: "UX Designer",
    image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    text: "As a career switcher, JOBRA helped me identify transferable skills I didn't know I had. My resume score went from 42% to 91%.",
    author: "Priya Sharma",
    role: "Data Analyst",
    image: "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Nzc5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    text: "The interview simulator was incredibly realistic. It prepared me for questions I actually got asked. Highly recommend to everyone.",
    author: "James Rodriguez",
    role: "Frontend Developer",
    image: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3NDg2MjM0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div style={{
      backgroundColor: "#18181b",
      border: "1px solid #27272a",
      borderRadius: 12,
      padding: 24,
      minWidth: 320,
      maxWidth: 320,
      flexShrink: 0,
    }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
        {[...Array(5)].map((_, i) => (
          <Star key={i} style={{ width: 16, height: 16, fill: "#facc15", color: "#facc15" }} />
        ))}
      </div>
      <p style={{ fontSize: 13, color: "#d4d4d8", marginBottom: 20, lineHeight: 1.6 }}>
        {testimonial.text}
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <ImageWithFallback
          src={testimonial.image}
          alt={testimonial.author}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{testimonial.author}</div>
          <div style={{ fontSize: 11, color: "#71717a" }}>{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section style={{ paddingTop: 80, paddingBottom: 80, backgroundColor: "black", overflow: "hidden" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", paddingLeft: 24, paddingRight: 24 }}>
        <h2 style={{ fontSize: 32, fontWeight: 700, textAlign: "center", color: "white", marginBottom: 16 }}>
          Wall of Success
        </h2>
        <p style={{ textAlign: "center", color: "#71717a", marginBottom: 48, fontSize: 14 }}>
          See how JOBRA has transformed careers and brought success stories to life.
        </p>
      </div>

      <div style={{ position: "relative" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, bottom: 0, width: 100, zIndex: 10,
          background: "linear-gradient(to right, black, transparent)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: 0, right: 0, bottom: 0, width: 100, zIndex: 10,
          background: "linear-gradient(to left, black, transparent)",
          pointerEvents: "none",
        }} />

        <div
          style={{
            display: "flex",
            gap: 20,
            width: "max-content",
            animation: "marquee-scroll 30s linear infinite",
          }}
        >
          {doubledTestimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
