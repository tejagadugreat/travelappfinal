import { useState, useEffect } from "react";

function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      return;
    }

    // Listen for the beforeinstallprompt event
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show prompt after a delay
      setTimeout(() => {
        const hasSeenPrompt = localStorage.getItem("hasSeenInstallPrompt");
        if (!hasSeenPrompt) {
          setShowPrompt(true);
        }
      }, 3000);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      // Fallback instructions
      alert(
        "To install this app:\n\n" +
        "Android: Tap the menu (⋮) → 'Add to Home screen'\n" +
        "iOS: Tap Share → 'Add to Home Screen'"
      );
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      localStorage.setItem("hasSeenInstallPrompt", "true");
    }
    
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    localStorage.setItem("hasSeenInstallPrompt", "true");
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="install-prompt">
      <div className="install-prompt-content">
        <h3>📱 Install Travel App</h3>
        <p>Add to your home screen for quick access!</p>
        <div className="install-prompt-buttons">
          <button onClick={handleInstall} className="btn-primary">
            Install Now
          </button>
          <button onClick={handleDismiss} className="btn-secondary">
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}

export default InstallPrompt;

