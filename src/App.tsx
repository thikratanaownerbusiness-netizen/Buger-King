/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturedMenu from './components/FeaturedMenu';
import CampaignSection from './components/CampaignSection';
import DeliveryExperience from './components/DeliveryExperience';
import AppPromo from './components/AppPromo';
import RewardsSection from './components/RewardsSection';
import SocialProof from './components/SocialProof';
import FranchiseCTA from './components/FranchiseCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="bg-[#121212] min-h-screen font-sans selection:bg-[#FF8732] selection:text-white pb-0">
      <Navigation />
      <Hero />
      <FeaturedMenu />
      <CampaignSection />
      <DeliveryExperience />
      <AppPromo />
      <RewardsSection />
      <SocialProof />
      <FranchiseCTA />
      <Footer />
    </main>
  );
}
