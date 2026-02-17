import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, GlowButton } from '@/components/common/GlassComponents';
import { pricingPlans } from '@/data/mockData';
import { Check, Sparkles } from 'lucide-react';

const PricingPage = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4" data-testid="pricing-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
            Choose Your <span className="text-gradient">Learning Plan</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Select the perfect plan for your learning journey. Upgrade or downgrade anytime.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              data-testid={`pricing-plan-${plan.id}`}
            >
              <GlassCard
                hover={false}
                className={`h-full relative ${
                  plan.popular
                    ? 'ring-2 ring-orange-500 scale-105'
                    : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-sm font-medium text-white glow-orange">
                    <Sparkles className="w-3 h-3 inline mr-1" />
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-heading font-bold text-white mb-4">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="text-5xl font-heading font-bold text-gradient">
                      ${plan.price}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-white/60">/month</span>
                    )}
                  </div>
                  <p className="text-white/60">{plan.credits} AI Credits</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-orange-500" />
                      </div>
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <GlowButton
                  variant={plan.popular ? 'primary' : 'secondary'}
                  className="w-full"
                  data-testid={`pricing-cta-${plan.id}`}
                >
                  {plan.price === 0 ? 'Get Started Free' : 'Choose Plan'}
                </GlowButton>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h2 className="text-3xl font-heading font-bold text-white text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                q: "What are AI Credits?",
                a: "AI Credits power our intelligent features like personalized recommendations, AI tutoring, and automated assessments."
              },
              {
                q: "Can I change my plan later?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
              },
              {
                q: "Do unused credits roll over?",
                a: "Yes, unused credits roll over to the next month for paid plans. Free plan credits reset monthly."
              },
              {
                q: "Is there a refund policy?",
                a: "We offer a 7-day money-back guarantee for all paid plans, no questions asked."
              }
            ].map((faq, idx) => (
              <GlassCard key={idx} data-testid={`faq-${idx}`}>
                <h3 className="text-lg font-heading font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-white/70">{faq.a}</p>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PricingPage;
