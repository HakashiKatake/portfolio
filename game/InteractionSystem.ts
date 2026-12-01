import Phaser from "phaser";
import { Zone } from "./Zones";

interface InteractionResult {
  type: string;
  data: Record<string, unknown>;
}

export class InteractionSystem {
  private scene: Phaser.Scene;
  private player: Phaser.Physics.Arcade.Sprite;
  private zones: Zone[];
  private onPanel: (lines: string[]) => void;
  private promptText: Phaser.GameObjects.Text | null = null;
  private activePanel = false;
  private dialogueIndex: number = 0;
  private activeNpcZone: Zone | null = null;

  constructor(
    scene: Phaser.Scene,
    player: Phaser.Physics.Arcade.Sprite,
    zones: Zone[],
    onPanel: (lines: string[]) => void
  ) {
    this.scene = scene;
    this.player = player;
    this.zones = zones;
    this.onPanel = onPanel;
  }

  getNearestZone(): Zone | null {
    let nearest: Zone | null = null;
    let minDist = Infinity;

    for (const zone of this.zones) {
      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        zone.x,
        zone.y
      );
      if (dist < zone.radius && dist < minDist) {
        minDist = dist;
        nearest = zone;
      }
    }
    return nearest;
  }

  updatePrompts() {
    const nearest = this.getNearestZone();
    if (!nearest || this.activePanel) {
      this.promptText?.setVisible(false);
      return;
    }

    if (!this.promptText) {
      this.promptText = this.scene.add.text(0, 0, "Interact", {
        fontFamily: "monospace",
        fontSize: "22px",
        color: "#fbbf24",
        stroke: "#000000",
        strokeThickness: 3,
      }).setOrigin(.5, 1).setDepth(20);
    }
    this.promptText.setPosition(this.player.x, this.player.y - 32).setVisible(true);
  }

  get hasPanel() { return this.activePanel; }

  checkInteraction(): InteractionResult | null {
    if (this.activeNpcZone) return this.advanceDialogue();

    // If a panel is already open, close it
    if (this.activePanel) {
      this.closePanel();
      return null;
    }

    const zone = this.getNearestZone();
    if (!zone) return null;

    switch (zone.type) {
      case "skill":
        this.showSkillPanel(zone);
        return { type: "skill", data: zone.data };
      case "project":
        this.showProjectPanel(zone);
        return { type: "project", data: zone.data };
      case "achievement":
        this.showAchievementPanel(zone);
        return { type: "achievement", data: zone.data };
      case "npc":
        this.startDialogue(zone);
        return { type: "npc", data: zone.data };
      case "contact":
        this.showContactPanel(zone);
        return { type: "contact", data: zone.data };
      case "secret":
        this.showInfoPanel(zone.data.message as string);
        return { type: "secret", data: zone.data };
      case "info":
        this.showInfoPanel(zone.data.message as string);
        return { type: "info", data: zone.data };
      default:
        return null;
    }
  }

  private showSkillPanel(zone: Zone) {
    // Animate crystal opening
    if (zone.sprite && this.scene.anims.exists("crystal-open-anim") === false) {
      this.scene.anims.create({
        key: "crystal-open-anim",
        frames: this.scene.anims.generateFrameNumbers("crystal-open", { start: 0, end: 3 }),
        frameRate: 6,
        repeat: 0,
      });
    }
    if (zone.sprite && zone.sprite instanceof Phaser.GameObjects.Sprite) {
      zone.sprite.play("crystal-open-anim");
    }

    const skill = zone.data as Record<string, string>;
    this.createPanel([
      `⚡ ${skill.name}`,
      `Level: ${skill.level}`,
      skill.description || "",
    ]);
  }

  private showProjectPanel(zone: Zone) {
    // Animate chest opening
    if (!this.scene.anims.exists("chest-open-anim")) {
      this.scene.anims.create({
        key: "chest-open-anim",
        frames: this.scene.anims.generateFrameNumbers("chest-open", { start: 0, end: 3 }),
        frameRate: 6,
        repeat: 0,
      });
    }
    if (zone.sprite && zone.sprite instanceof Phaser.GameObjects.Sprite) {
      zone.sprite.play("chest-open-anim");
    }

    const project = zone.data as Record<string, string>;
    const categoryLabels: Record<string, string> = {
      mobile: "📱 Mobile",
      pc: "🖥️ PC",
      gamejam: "🏆 Game Jam",
      personal: "🌟 Personal",
      tools: "🔧 Tools",
    };
    const cat = categoryLabels[project.category] || project.category;
    const lines = [
      `📦 ${project.name}`,
      `Engine: ${project.engine} | ${cat}`,
      project.description || "",
    ];
    if (project.demo) lines.push(`🎮 Demo: ${project.demo}`);
    this.createPanel(lines);
  }

  private showAchievementPanel(zone: Zone) {
    const achievement = zone.data as Record<string, unknown>;
    this.createPanel([
      `🏆 ${achievement.title}`,
      `Year: ${achievement.year}`,
    ]);
  }

  private showContactPanel(zone: Zone) {
    const contact = zone.data as Record<string, string>;
    const lines = [
      "📡 CONTACT TERMINAL",
      "──────────────",
      "",
      "🏆 Achievement Unlocked!",
      "You explored my portfolio!",
      "",
    ];
    if (contact.github) lines.push(`🐙 GitHub: ${contact.github}`);
    if (contact.linkedin) lines.push(`💼 LinkedIn: ${contact.linkedin}`);
    if (contact.email) lines.push(`✉️ Email: ${contact.email}`);

    this.createPanel(lines);
  }

  private showInfoPanel(message: string) {
    this.createPanel([message]);
  }

  private startDialogue(zone: Zone) {
    const dialogues = zone.data.dialogues as string[];
    if (!dialogues?.length) return;
    this.activeNpcZone = zone;
    this.dialogueIndex = 0;
    const name = zone.data.name as string;
    this.createPanel([`${name}:`, "", dialogues[0]]);
  }

  private advanceDialogue(): InteractionResult | null {
    if (!this.activeNpcZone) return null;
    const dialogues = this.activeNpcZone.data.dialogues as string[];
    this.dialogueIndex++;

    if (this.dialogueIndex >= dialogues.length) {
      this.closePanel();
      this.activeNpcZone = null;
      this.dialogueIndex = 0;
      return null;
    }

    this.closePanel();
    const name = this.activeNpcZone.data.name as string;
    this.createPanel(
      [`${name}:`, "", dialogues[this.dialogueIndex]]
    );
    return { type: "npc", data: this.activeNpcZone.data };
  }

  private createPanel(lines: string[]) {
    this.activePanel = true;
    this.onPanel(lines.filter(Boolean));
  }

  private closePanel() {
    this.activePanel = false;
    this.onPanel([]);
  }
}
