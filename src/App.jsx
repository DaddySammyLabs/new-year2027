import Home from "./pages/Home";
import { useLanguage } from "./hooks/useLanguage";

function App() {
  const { language, changeLanguage, t } = useLanguage();

  return <Home t={t} language={language} changeLanguage={changeLanguage} />;
}

export default App;
