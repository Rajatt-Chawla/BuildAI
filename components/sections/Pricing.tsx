"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Discovery",
    price: "$5k",
    description: "Ideal for validation and understanding technical feasibility before building.",
    features: [
      "AI Opportunity Audit",
      "Data Infrastructure Review",
      "Draft Architecture Document",
      "ROI Projection Model",
      "1-Week Delivery"
    ],
    highlighted: false,
  },
  {
    name: "Prototype",
    price: "$25k",
    description: "Our core offering. Get a fully functioning, deployable proof-of-concept AI system.",
    features: [
      "Everything in Discovery",
      "Custom Model Fine-tuning",
      "API Integration & Wrapper",
      "Basic Frontend UI",
      "4-Week Delivery",
      "Production Roadmap"
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "End-to-end production systems for massive scale and compliance.",
    features: [
      "Dedicated Engineering Pod",
      "Advanced Security & Compliance",
      "SLA & Continuous Monitoring",
      "On-premise Deployment Options",
      "Unlimited Iterations"
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-32 px-6 lg:px-12 bg-zinc-950 relative" id="pricing">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-highlight/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading 
          title="Predictable Pricing" 
          subtitle="No open-ended retainers. Fixed costs for fixed deliverables."
          align="center"
        />

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative rounded-3xl p-8 bg-black border ${tier.highlighted ? 'border-neon-blue/50 shadow-[0_0_30px_rgba(0,229,255,0.1)] py-12' : 'border-white/10'}`}
            >
              {tier.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neon-blue text-black font-semibold uppercase text-xs tracking-wider px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold font-space-grotesk text-white mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl lg:text-5xl font-black font-space-grotesk text-white tracking-tight">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-zinc-500 text-sm">/ project</span>}
                </div>
                <p className="text-zinc-400 text-sm">{tier.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {tier.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${tier.highlighted ? 'text-neon-blue' : 'text-zinc-500'}`} />
                    <span className="text-sm text-zinc-300">{feature}</span>
                  </div>
                ))}
              </div>

              <AnimatedButton 
                variant={tier.highlighted ? 'primary' : 'outline'} 
                className={`w-full justify-center ${!tier.highlighted && 'bg-zinc-900 border-white/10'}`}
              >
                {tier.price === "Custom" ? "Contact Us" : "Start Project"}
              </AnimatedButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
