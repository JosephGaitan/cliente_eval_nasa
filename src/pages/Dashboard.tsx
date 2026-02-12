import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { GallerySection } from '../sections/GallerySection';

export const Dashboard: React.FC = () => {
  return (
    <>
      <HeroSection />
      <GallerySection />
    </>
  );
};
