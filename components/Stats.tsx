"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { Award, Users, ChefHat, UtensilsCrossed } from "lucide-react";

const stats = [
  {
    icon: Award,
    end: 25,
    suffix: "+",
    label: "Years Experience",
  },
  {
    icon: Users,
    end: 50,
    suffix: "K+",
    label: "Happy Guests",
  },
  {
    icon: UtensilsCrossed,
    end: 120,
    suffix: "+",
    label: "Signature Dishes",
  },
  {
    icon: ChefHat,
    end: 15,
    suffix: "+",
    label: "Expert Chefs",
  },
];

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className="bg-black py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-3xl bg-neutral-900 border border-neutral-800 p-8 text-center hover:border-yellow-500 transition"
              >
                <Icon
                  size={40}
                  className="mx-auto text-yellow-500 mb-5"
                />

                <h2 className="text-5xl font-bold text-white mb-2">
                  {inView ? (
                    <CountUp
                      end={stat.end}
                      duration={2}
                      suffix={stat.suffix}
                    />
                  ) : (
                    0
                  )}
                </h2>

                <p className="text-gray-400">
                  {stat.label}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}