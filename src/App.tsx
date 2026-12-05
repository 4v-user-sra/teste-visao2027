/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { ProjectProfile } from './components/ProjectProfile';
import { Timeline2026 } from './components/Timeline2026';
import { Results } from './components/Results';
import { Learnings } from './components/Learnings';
import { Objectives } from './components/Objectives';
import { PendingActions } from './components/PendingActions';
import { Closing } from './components/Closing';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-black text-brand-ivory selection:bg-brand-gold selection:text-brand-black">
      <Hero />
      <ProjectProfile />
      <Timeline2026 />
      <Results />
      <Learnings />
      <Objectives />
      <PendingActions />
      <Closing />
    </div>
  );
}
