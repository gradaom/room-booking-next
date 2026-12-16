import "../styles/globals.css";
import { wrapper } from "@redux/store";

var module = { exports: {} };

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default wrapper.withRedux(MyApp);
