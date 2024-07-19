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
