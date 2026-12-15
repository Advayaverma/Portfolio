import { useDeviceMode } from "./hooks/useDeviceMode";
import { DesktopPortfolioView } from "./components/desktop/DesktopPortfolioView";
import { MobileStoryView } from "./components/mobile/MobileStoryView";

export function App() {
  const { deviceMode, setOverrideMode } = useDeviceMode();

  if (deviceMode === "desktop") {
    return (
      <DesktopPortfolioView
        onSwitchToStory={() => setOverrideMode("mobile")}
      />
    );
  }

  return (
    <MobileStoryView
      showDesktopSwitcher
      onSwitchToDesktop={() => setOverrideMode("desktop")}
    />
  );
}

export default App;
