import React from 'react';
import { X, ArrowDown, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PortfolioItem } from '../types';

interface VideoModalProps {
  project: PortfolioItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen || !project) return null;

  return (
    <div
      id="video-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="video-modal-content"
        className="relative bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl border border-neutral-200 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 hover:bg-white text-[#5B5B5B] hover:text-[#1E1E1E] shadow-sm transition-colors"
          aria-label={t('videoModal.close')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project Image Frame */}
        <div className="relative aspect-video w-full max-w-2xl mx-auto overflow-hidden bg-black">
          <img
            src={project.thumbnailUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Modal Body Info */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#1E1E1E] tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm text-[#5B5B5B] mt-1.5 leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.youtubeId && (
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#8FA98B] hover:bg-[#789474] text-white transition-colors shrink-0 shadow-xs"
              >
                <span>{t('videoModal.resultLink')}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Metrics & Tags */}
          <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5B5B5B]">
            <div className="flex items-center gap-4">
              {project.views && (
                <span className="flex items-center gap-1 font-medium text-[#1E1E1E]">
                  <TrendingUp className="w-3.5 h-3.5 text-[#8FA98B]" />
                  {project.views}
                </span>
              )}
              {project.retention && (
                <span className="flex items-center gap-1 font-semibold text-[#40563E] bg-[#E7EFE6] px-2 py-0.5 rounded">
                  {project.retention}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[#F7F9F7] text-[#5B5B5B] border border-neutral-200 px-2 py-0.5 rounded text-[11px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
