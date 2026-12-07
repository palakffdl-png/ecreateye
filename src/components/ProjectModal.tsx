import React from 'react';
import { X, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface ProjectData {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  metrics: string;
  description: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onStartSimilar: (category: string) => void;
  instagramUrl: string;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartSimilar,
  instagramUrl,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-zinc-200 rounded-3xl shadow-2xl my-8 text-[#0B0F12] overflow-hidden">
        {/* Header bar */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 bg-zinc-50/50">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase font-mono tracking-widest text-[#4D4DF9] font-medium">
              {project.category}
            </span>
            <span className="text-zinc-300 font-mono">/</span>
            <span className="text-xs font-mono text-zinc-500">{project.year}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-zinc-200 hover:border-[#4D4DF9] hover:bg-zinc-100 text-zinc-500 hover:text-[#0B0F12] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="max-h-[75vh] overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Main Visual */}
          <div className="relative rounded-2xl overflow-hidden border border-zinc-200 shadow-md aspect-[16/10] max-h-[420px] bg-zinc-100">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider block mb-1">
                  CLIENT: {project.client}
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                  {project.title}
                </h2>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-xs font-mono text-white whitespace-nowrap shadow-sm">
                RESULT: {project.metrics}
              </div>
            </div>
          </div>

          {/* Grid summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                  THE CHALLENGE
                </h4>
                <p className="text-sm leading-relaxed text-zinc-600 font-sans">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#4D4DF9] font-semibold mb-2">
                  THE ECREATEYE SOLUTION
                </h4>
                <p className="text-sm leading-relaxed text-zinc-600 font-sans">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8F9FC] border border-zinc-200 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#0B0F12] font-semibold">
                DELIVERABLES
              </h4>
              <ul className="space-y-2 text-xs text-zinc-700">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4D4DF9] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-zinc-200 space-y-2">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 text-xs font-mono text-zinc-700 transition-all shadow-2xs"
                >
                  View on Instagram
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-6 border-t border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600 text-center sm:text-left font-sans">
            Inspired by this work? We can execute a tailor-made strategy for your brand.
          </p>
          <button
            onClick={() => {
              onClose();
              onStartSimilar(project.category);
            }}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#4D4DF9] hover:bg-[#3d3de8] text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer"
          >
            Create Similar Project
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
