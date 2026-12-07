import { useState } from "react";
import { skillCategories } from "./data/skills";

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = skillCategories[activeIndex];

  return (
    <section id="skills" className="border-b border-white/8 py-16">
      <div className="rounded-2xl border border-white/8 bg-[#111111] p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Technical Stack
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              {current.description}
            </p>
          </div>

          {/* Reference-Style Underline Tabs */}
          <div className="flex items-center gap-6 border-b border-white/8 sm:border-b-0">
            {skillCategories.map((category, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={category.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`border-b-2 pb-2 text-xs font-medium transition sm:pb-1.5 ${
                    isActive
                      ? "border-white text-white"
                      : "border-transparent text-neutral-500 hover:text-neutral-300"
                  }`}
                >
                  {category.title.split(" ")[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress/Divider Bar Inspired by Reference */}
        <div className="mt-5 grid grid-cols-3 gap-1.5">
          {skillCategories.map((cat, idx) => (
            <div
              key={cat.title}
              className={`h-1 rounded-full transition ${
                idx === activeIndex ? "bg-white" : "bg-white/8"
              }`}
            />
          ))}
        </div>

        {/* Nested Skill Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {current.items.map((skill) => (
            <div
              key={skill}
              className="rounded-xl border border-white/6 bg-[#171717] px-4 py-3 text-sm font-medium text-neutral-200 transition hover:border-white/16 hover:text-white"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
