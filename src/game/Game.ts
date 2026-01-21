import Phaser from "phaser";
import MainScene from "./scenes/MainScene";

let game: Phaser.Game | null = null;

export function startGame(containerId: string) {
  if (game) return; // prevent duplicate canvas

  // Get the container element and its dimensions
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container with id ${containerId} not found`);
    return;
  }

  // Calculate responsive dimensions
  const rect = container.getBoundingClientRect();
  const isMobile = window.innerWidth < 768;
  const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
  
  // Responsive sizing
  let width = Math.max(rect.width, 400);
  let height = Math.max(rect.height, 300);
  
  // Ensure minimum dimensions for gameplay
  if (isMobile) {
    width = Math.max(width, 480);
    height = Math.max(height, 360);
  } else if (isTablet) {
    width = Math.max(width, 600);
    height = Math.max(height, 500);
  } else {
    width = Math.max(width, 800);
    height = Math.max(height, 600);
  }

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: containerId,
    width: width,
    height: height,
    backgroundColor: "#020617",
    physics: {
      default: "arcade",
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false,
      },
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      expandParent: true,
      fullscreenTarget: containerId,
    },
    input: {
      keyboard: true,
      mouse: true,
      touch: true,
    },
    scene: [MainScene],
  };

  game = new Phaser.Game(config);
  
  // Handle window resize for responsiveness
  window.addEventListener("resize", () => {
    if (game) {
      const newRect = container.getBoundingClientRect();
      const newWidth = Math.max(newRect.width, isMobile ? 400 : 600);
      const newHeight = Math.max(newRect.height, isMobile ? 300 : 400);
      game.scale.resize(newWidth, newHeight);
    }
  });
}
