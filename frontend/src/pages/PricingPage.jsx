import React, { useState } from "react";
import { motion } from "framer-motion"; // Using the installed library
import Layout from "../components/layout/Layout";
import Navbar from "../components/layout/Navbar";
import SpotlightCard from "../components/ui/SpotlightCard";
import GlowButton from "../components/ui/GlowButton";

const pricingData = [
  {
    name: "Refraction",
    price: "0",
    description: "Perfect for visualizing your first ideas.",
    features: [
      "1 Project Workspace",
      "Basic Analytics",
      "48h Support Response",
      "Community Access",
    ],
    popular: false,
  },
  {
    name: "Prism Pro",
    price: "29",
    description: "For teams requiring clarity and speed.",
    features: [
      "Unlimited Workspaces",
      "Real-time Collaboration",
      "AI-Powered Insights",
      "Priority Glass Support",
      "Export to 4K",
    ],
    popular: true,
  },
  {
    name: "Full Spectrum",
    price: "99",
    description: "Custom solutions for enterprise clarity.",
    features: [
      "Dedicated Server",
      "SSO & Advanced Security",
      "Audit Logs",
      "24/7 Dedicated Agent",
      "Custom Contracts",
    ],
    popular: false,
  },
];

const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-blue-400 flex-shrink-0"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const PricingPage = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <Layout>
      <Navbar />

      <div className="relative pt-32 pb-20 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight"
            >
              Transparent pricing,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
                crystal clear value.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              Choose the plan that fits your transparency needs. No hidden fees.
            </motion.p>

            {/* Luxury Toggle Switch */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center items-center gap-4 mt-8"
            >
              <span
                className={`text-sm font-medium transition-colors ${
                  !annual ? "text-slate-900" : "text-slate-500"
                }`}
              >
                Monthly
              </span>

              <button
                onClick={() => setAnnual(!annual)}
                className="relative w-16 h-8 rounded-full bg-slate-200/50 border border-white/50 shadow-inner transition-colors"
              >
                <div
                  className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ease-out ${
                    annual ? "left-9" : "left-1"
                  }`}
                />
              </button>

              <span
                className={`text-sm font-medium transition-colors ${
                  annual ? "text-slate-900" : "text-slate-500"
                }`}
              >
                Yearly{" "}
                <span className="text-blue-500 text-xs font-bold bg-blue-50 px-2 py-0.5 rounded-full ml-1">
                  -20%
                </span>
              </span>
            </motion.div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {pricingData.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={plan.popular ? "-mt-4 mb-4 md:mb-0" : ""}
              >
                <SpotlightCard
                  popular={plan.popular}
                  className="p-8 h-full flex flex-col backdrop-blur-md"
                >
                  {/* Card Header */}
                  <div className="mb-8">
                    <h3 className="text-lg font-medium text-slate-500 mb-2">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold text-slate-800 tracking-tight">
                        ${annual ? Math.floor(plan.price * 0.8) : plan.price}
                      </span>
                      <span className="text-slate-400">/mo</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-4 leading-relaxed border-b border-white/10 pb-6">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <CheckIcon />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <div className="mt-auto">
                    <GlowButton
                      primary={plan.popular}
                      className="w-full justify-center"
                    >
                      {plan.price === "0" ? "Start Free" : "Subscribe Now"}
                    </GlowButton>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* FAQ or Trust Section at bottom */}
          <div className="mt-24 text-center border-t border-white/20 pt-12">
            <p className="text-slate-400 text-sm">
              Trusted by open teams at{" "}
              <span className="font-semibold text-slate-600">
                Vercel, Linear, and Stripe.
              </span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PricingPage;
