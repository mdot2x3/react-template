import App from "./App";
import Sample from "./Sample";
import ErrorPage from "./ErrorPage";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "sample",
    element: <Sample />,
  },
];

export default routes;
