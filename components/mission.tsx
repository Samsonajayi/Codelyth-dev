import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "TechFlow Inc.",
    content:
      "StreamLine has transformed how our team operates. We've reduced manual work by 80% and our productivity has never been higher.",
    avatar: "/professional-woman-headshot.png",
  },
  {
    name: "Marcus Rodriguez",
    role: "Project Manager",
    company: "Digital Dynamics",
    content:
      "The automation capabilities are incredible. What used to take hours now happens automatically. Our clients are amazed by our efficiency.",
    avatar: "/professional-man-headshot.png",
  },
  {
    name: "Emily Watson",
    role: "CEO",
    company: "StartupLab",
    content:
      "As a growing startup, StreamLine has been essential for scaling our operations without hiring more staff. It's like having an extra team member.",
    avatar: "/professional-woman-ceo.png",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-4">
            Loved by teams
            <span className="text-primary"> worldwide</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Join thousands of teams who have transformed their workflows with StreamLine.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
