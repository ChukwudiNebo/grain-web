import React, { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import routeNames from './RouteNames';
import Errorpage from '../views/404/Errorpage';
import PrivacyPolicy from '../views/pages/privacy-policy/PrivacyPolicy';
import Insight from '../views/pages/insight/Insight';
import Homepage from '../views/pages/home/Homepage';
import AboutUs from '../views/pages/about-us/AboutUs';
import TermsAndConditions from '../views/pages/terms-and-conditions/TermsAndConditions';
import Expertise from '../views/pages/expertise/Expertise';
import ContactUs from '../views/pages/contact-us/ContactUs';
import FAQS from '../views/pages/faqs/FAQS';
import ResearchAndReports from '../views/pages/research-and-reports/ResearchAndReports';
import PmagWorkshop from '../views/pages/pmag-workshop/PmagWorkshop';
import NewsDetails from '../views/pages/news-details/NewsDetails';
import Events from '../views/pages/events/Events';
import ReportsAndResearchDetailsPage from '../views/pages/reports-and-research/ReportsAndResearchDetailsPage';

// Import lazy-loaded components
// const Homepage = lazy(async () => await import('../views/pages/home/Homepage'));
// const AboutUs = lazy(
//   async () => await import('../views/pages/about-us/AboutUs')
// );
const Router = (): JSX.Element => {
  const router = createBrowserRouter([
    {
      path: routeNames.home,
      element: <Homepage />,
    },
    {
      path: routeNames.about,
      element: <AboutUs />,
    },
    {
      path: routeNames.expertise,
      element: <Expertise />,
    },
    {
      path: routeNames.insights,
      element: <Insight />,
    },
    {
      path: routeNames.newsDetails,
      element: <NewsDetails />,
    },
    {
      path: routeNames.contactUs,
      element: <ContactUs />,
    },
    {
      path: routeNames.faqs,
      element: <FAQS />,
    },
    {
      path: routeNames.researchAndReport,
      element: <ResearchAndReports />,
    },
    {
      path: routeNames.researchAndReportDetails,
      element: <ReportsAndResearchDetailsPage />,
    },
    {
      path: routeNames.pmagWorkshop,
      element: <PmagWorkshop />,
    },
    {
      path: routeNames.events,
      element: <Events />,
    },
    {
      path: routeNames.privacyPolicy,
      element: <PrivacyPolicy />,
    },
    {
      path: routeNames.termsAndConditions,
      element: <TermsAndConditions />,
    },
    {
      path: routeNames.noWhere,
      element: <Errorpage />,
    },
  ]);
  return <RouterProvider router={router} />;
};

export default Router;
