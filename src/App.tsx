import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedWork } from './components/FeaturedWork';
import { ServicesSection } from './components/ServicesSection';
import { FAQSection } from './components/FAQSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { EditProfileModal } from './components/EditProfileModal';
import {
  initialProfileData,
  featuredProjects,
  servicesData,
  processSteps,
} from './data/portfolioData';
import { PortfolioItem, ProfileData } from './types';

const PROFILE_STORAGE_KEY = 'ac_space_video_editor_profile_v1';

const getStoredProfile = (): ProfileData => {
  const fallbackProfile = initialProfileData;

  if (typeof window === 'undefined') {
    return fallbackProfile;
  }

  try {
    const storage = window.localStorage;
    const saved = storage.getItem(PROFILE_STORAGE_KEY);
    if (!saved) {
      return fallbackProfile;
    }

    const parsed = JSON.parse(saved) as Partial<ProfileData>;
    const sanitizedProfile: ProfileData = {
      ...fallbackProfile,
      ...parsed,
      heroImageUrl:
        typeof parsed.heroImageUrl === 'string' && parsed.heroImageUrl.trim() !== ''
          ? parsed.heroImageUrl
          : fallbackProfile.heroImageUrl,
      showreelYoutubeId:
        typeof parsed.showreelYoutubeId === 'string' && parsed.showreelYoutubeId.trim() !== ''
          ? parsed.showreelYoutubeId
          : fallbackProfile.showreelYoutubeId,
    };

    if (
      !sanitizedProfile.heroImageUrl ||
      sanitizedProfile.heroImageUrl.includes('unsplash.com') ||
      sanitizedProfile.heroImageUrl.includes('i.pinimg.com') ||
      sanitizedProfile.heroImageUrl === '/photo.png'
    ) {
      sanitizedProfile.heroImageUrl = fallbackProfile.heroImageUrl;
    }

    storage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(sanitizedProfile));
    return sanitizedProfile;
  } catch (error) {
    console.error('Failed to load saved profile', error);
    return fallbackProfile;
  }
};

const persistProfile = (profile: ProfileData) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Failed to save profile', error);
  }
};

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => getStoredProfile());

  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const handleSelectProject = (project: PortfolioItem) => {
    setSelectedVideo(project);
    setIsVideoModalOpen(true);
  };

  const handlePlayShowreel = () => {
    const youtubeId = profile.showreelYoutubeId?.trim() || initialProfileData.showreelYoutubeId;
    const showreelItem: PortfolioItem = {
      id: 'showreel',
      title: `${profile.name} — Official Video Editor Showreel`,
      category: 'Brand & Ads',
      thumbnailUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      youtubeId,
      views: 'Featured Reel',
      retention: '4K 60FPS',
      clientName: profile.name,
      description: 'A rapid showcase of pacing arcs, kinetic typography, 3D camera tracking, sound design hits, and cinematic color grades.',
      aspectRatio: '16:9',
      tags: ['Showreel', 'Sound Design', 'Motion Graphics', 'Color Grade'],
    };
    setSelectedVideo(showreelItem);
    setIsVideoModalOpen(true);
  };

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    persistProfile(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F7] text-[#1E1E1E]">
      {/* Top Navigation */}
      <Header
        profile={profile}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          profile={profile}
          onWatchReel={handlePlayShowreel}
        />

        {/* Featured Projects (4 Curated Cards) */}
        <FeaturedWork
          projects={featuredProjects}
          onSelectProject={handleSelectProject}
        />

        {/* 4-Step Editing Process */}
        <ProcessSection
          steps={processSteps}
        />

        {/* Services & Editing Software Stack */}
        <ServicesSection
          services={servicesData}
        />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Let's Connect (Replaces contact form with direct info & showreel) */}
        <ContactSection
          profile={profile}
        />
      </main>

      {/* Simplified Footer */}
      <Footer profile={profile} />

      {/* Video Modal Player */}
      <VideoModal
        isOpen={isVideoModalOpen}
        project={selectedVideo}
        onClose={() => setIsVideoModalOpen(false)}
      />

      {/* Info Placeholder Customizer */}
      <EditProfileModal
        isOpen={isCustomizerOpen}
        profile={profile}
        onClose={() => setIsCustomizerOpen(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
