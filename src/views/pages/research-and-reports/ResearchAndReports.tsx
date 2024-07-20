import React from 'react'
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import InsightsAndRegional from '../../components/molecules/insights-and-regional/InsightsAndRegional';
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import ResearchActivities from '../../components/molecules/research-activities/ResearchActivities';

const ResearchAndReports = () => {
  return (
    <>
      <LayoutWrapper>
        <HeroBG
          header='Research and Reports'
          paragraph='At Grain, we believe in staying ahead of the curve when it comes to understanding the business environment. Our research and reports provide valuable insights into the latest trends, challenges, and opportunities facing businesses today'
        />
        <InsightsAndRegional />
        <ResearchActivities />
      </LayoutWrapper>
    </>
  );
}

export default ResearchAndReports
