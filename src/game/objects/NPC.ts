import Phaser from "phaser";

export default class NPC extends Phaser.Physics.Arcade.Sprite {
  skillKey: string;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string,
    skillKey: string
  ) {
    super(scene, x, y, texture);
    this.skillKey = skillKey;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setImmovable(true);
    this.setScale(1.2);

    // Idle fake-3D bounce
    scene.tweens.add({
      targets: this,
      y: y - 8,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
  }
}
