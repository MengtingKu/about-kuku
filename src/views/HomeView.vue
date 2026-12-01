<script setup lang="ts">
import ContactCtaSection from '@/components/home/ContactCtaSection.vue';
import ExperienceTimelineSection from '@/components/home/ExperienceTimelineSection.vue';
import FeaturedProjectsSection from '@/components/home/FeaturedProjectsSection.vue';
import HomeHeroSection from '@/components/home/HomeHeroSection.vue';
import IronmanTeaserSection from '@/components/home/IronmanTeaserSection.vue';
import SkillsAndCertsSection from '@/components/home/SkillsAndCertsSection.vue';
import ValuePropositionSection from '@/components/home/ValuePropositionSection.vue';
</script>

<template>
  <div>
    <HomeHeroSection />
    <ValuePropositionSection />
    <SkillsAndCertsSection />
    <FeaturedProjectsSection />
    <ExperienceTimelineSection />
    <IronmanTeaserSection />
    <ContactCtaSection />
  </div>
</template>
