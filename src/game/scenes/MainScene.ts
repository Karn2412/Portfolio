import Phaser from "phaser";
import NPC from "../objects/NPC";
import { SaveSystem } from "../systems/SaveSystem";

export default class MainScene extends Phaser.Scene {
  player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  speed = 220;
  save = SaveSystem.load();
  private pauseHandler!: () => void;
  private resumeHandler!: () => void;

  constructor() {
    super("MainScene");
  }

  preload() {
    // Create player sprite using graphics
    const playerGraphics = this.make.graphics({ x: 0, y: 0 });
    playerGraphics.fillStyle(0x3b82f6, 1);
    playerGraphics.fillRect(0, 0, 32, 48);
    playerGraphics.fillStyle(0x60a5fa, 1);
    playerGraphics.fillCircle(16, 12, 8);
    playerGraphics.generateTexture("player", 32, 48);
    playerGraphics.destroy();

    // Create NPC sprite using graphics
    const npcGraphics = this.make.graphics({ x: 0, y: 0 });
    npcGraphics.fillStyle(0xf97316, 1);
    npcGraphics.fillRect(0, 0, 32, 32);
    npcGraphics.fillStyle(0xffb347, 1);
    npcGraphics.fillCircle(16, 10, 6);
    npcGraphics.generateTexture("npc", 32, 32);
    npcGraphics.destroy();

    // Create coin sprite using graphics
    const coinGraphics = this.make.graphics({ x: 0, y: 0 });
    coinGraphics.fillStyle(0xfbbf24, 1);
    coinGraphics.fillCircle(8, 8, 6);
    coinGraphics.lineStyle(2, 0xf59e0b, 1);
    coinGraphics.strokeCircle(8, 8, 6);
    coinGraphics.generateTexture("coin", 16, 16);
    coinGraphics.destroy();
  }

  create() {
    const WORLD = 2500;
    this.physics.world.setBounds(0, 0, WORLD, WORLD);
    this.cameras.main.setBounds(0, 0, WORLD, WORLD);

    this.player = this.physics.add.sprite(WORLD / 2, WORLD / 2, "player");
    this.player.setCollideWorldBounds(true);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    // NPCs
    const reactNPC = new NPC(this, 1200, 1000, "npc", "react");
    const jsNPC = new NPC(this, 1600, 1300, "npc", "javascript");
    const dbNPC = new NPC(this, 800, 1500, "npc", "database");

    this.physics.add.overlap(this.player, reactNPC, () =>
      this.openNPC("🌐 Frontend Skills", "React, TypeScript & Modern Web Development")
    );

    this.physics.add.overlap(this.player, jsNPC, () =>
      this.openNPC("⚙️ Backend Skills", "Node.js, Express & API Development")
    );

    this.physics.add.overlap(this.player, dbNPC, () =>
      this.openNPC("💾 Database & Tools", "MongoDB, PostgreSQL & Supabase")
    );

    // Collectibles
    const coins = this.physics.add.group();
    for (let i = 0; i < 20; i++) {
      coins.create(
        Phaser.Math.Between(800, 1800),
        Phaser.Math.Between(800, 1800),
        "coin"
      );
    }

    this.physics.add.overlap(this.player, coins, (_, coin: any) => {
      coin.destroy();
      // Play pickup sound effect
      this.playPickupSound();
      this.incrementSkill("exploration", 5);
      navigator.vibrate?.(30);
    });

    // Pause / Resume with state checks
    this.pauseHandler = () => {
      // Check if scene is running before pausing
      const sceneManager = this.scene;
      const isRunning = sceneManager.isActive("MainScene");
      if (isRunning) {
        this.scene.pause();
      }
    };
    this.resumeHandler = () => {
      // Check if scene is paused before resuming
      const sceneManager = this.scene;
      const isPaused = !sceneManager.isActive("MainScene");
      if (isPaused) {
        this.scene.resume();
      }
    };
    
    window.addEventListener("pause-game", this.pauseHandler);
    window.addEventListener("resume-game", this.resumeHandler);
    
    // Cleanup on shutdown
    this.events.once("shutdown", () => {
      window.removeEventListener("pause-game", this.pauseHandler);
      window.removeEventListener("resume-game", this.resumeHandler);
    });
  }

  openNPC(title: string, text: string) {
    window.dispatchEvent(
      new CustomEvent("open-portfolio", {
        detail: { title, text, type: "npc" },
      })
    );
  }

  incrementSkill(skill: string, value: number) {
    this.save.skills[skill] = (this.save.skills[skill] || 0) + value;
    SaveSystem.save(this.save);

    window.dispatchEvent(
      new CustomEvent("skill-update", {
        detail: this.save.skills,
      })
    );
  }

  playPickupSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  }

  update() {
    const cursors = this.input.keyboard!.createCursorKeys();
    this.player.setVelocity(0);

    // Keyboard controls
    if (cursors.left?.isDown) this.player.setVelocityX(-this.speed);
    if (cursors.right?.isDown) this.player.setVelocityX(this.speed);
    if (cursors.up?.isDown) this.player.setVelocityY(-this.speed);
    if (cursors.down?.isDown) this.player.setVelocityY(this.speed);

    // Mobile/Touch controls - swipe and drag
    if (this.input.activePointer.isDown) {
      const touch = this.input.activePointer;
      // Use worldX and worldY for touch position
      const touchX = touch.x;
      const touchY = touch.y;
      
      // Get the game center
      const gameWidth = this.game.scale.width;
      const gameHeight = this.game.scale.height;
      const centerX = gameWidth / 2;
      const centerY = gameHeight / 2;

      // Calculate direction from center
      const dx = touchX - centerX;
      const dy = touchY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Only move if touch is away from center (dead zone)
      if (distance > 50) {
        const angle = Math.atan2(dy, dx);
        this.player.setVelocityX(Math.cos(angle) * this.speed);
        this.player.setVelocityY(Math.sin(angle) * this.speed);
      }
    }

    // Fake-3D tilt
    this.player.rotation = this.player.body.velocity.x * 0.001;
  }
}
