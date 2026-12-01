import Phaser from "phaser";
import { createPlayer, setupPlayerAnimations, updatePlayer, type GameControls } from "./Player";
import { createZones, worldLayout, type Zone } from "./Zones";
import { InteractionSystem } from "./InteractionSystem";
import type { PortfolioData } from "@/components/types";

export class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private zones: Zone[] = [];
  private interactionSystem!: InteractionSystem;
  private portfolioData!: PortfolioData;
  private backgrounds: Phaser.GameObjects.TileSprite[] = [];
  private controls!: GameControls;
  private layout!: ReturnType<typeof worldLayout>;
  private reducedMotion = false;

  constructor() {
    super({ key: "GameScene" });
  }

  preload() {
    // Load player sprites
    this.load.spritesheet("player-idle", "/assets/player/Player-Idle-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("player-run", "/assets/player/Player-Run-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("player-jump", "/assets/player/Player-Jump-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("player-fall", "/assets/player/Player-Fall-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });

    // Load backgrounds
    this.load.image("bg-sky", "/assets/backgrounds/parallax-background-sky.png");
    this.load.image("bg-mountains", "/assets/backgrounds/parallax-background-mountains.png");
    this.load.image("bg-trees1", "/assets/backgrounds/parallax-forest-trees-01.png");
    this.load.image("bg-trees2", "/assets/backgrounds/parallax-forest-trees-02.png");

    // Load tiles
    this.load.image("tile-top", "/assets/tiles/Tile-01.png");
    this.load.image("tile-mid", "/assets/tiles/Tile-13.png");

    // Load objects
    this.load.spritesheet("chest-closed", "/assets/objects/Obj-Chest-Closed-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("chest-open", "/assets/objects/Obj-Chest-Opening-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("crystal-idle", "/assets/objects/Obj-Crystal-Idle-32x32.png", {
      frameWidth: 32,
      frameHeight: 32,
    });
    this.load.spritesheet("crystal-open", "/assets/objects/Obj-Crystal-Open-32x32.png", {
      frameWidth: 32,
      frameHeight: 32,
    });
    this.load.image("statue", "/assets/objects/Obj-Statue.png");
    this.load.image("lamp", "/assets/objects/Obj-Lamp-On.png");
    this.load.image("key", "/assets/objects/Obj-Key.png");
    this.load.image("gate", "/assets/objects/Obj-Village-Gate-Top.png");
    this.load.image("fence", "/assets/objects/Obj-Fence.png");
    this.load.image("barrel", "/assets/objects/Obj-Barrel.png");
    this.load.image("boxes", "/assets/objects/Obj-Boxes.png");
    this.load.image("flag", "/assets/objects/Obj-Flag-Hanging-01.png");

    // Load NPCs
    this.load.spritesheet("npc-alchemist", "/assets/npc/NPC-Alchemist-Idle-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("npc-miner", "/assets/npc/NPC-Miner-Idle-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("npc-shaman", "/assets/npc/NPC-Old-Shaman-Idle-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });
    this.load.spritesheet("npc-village-lady", "/assets/npc/NPC-Village-Lady-01-Talk-24x24.png", {
      frameWidth: 24,
      frameHeight: 24,
    });

    // Load UI
    this.load.image("quest-mark", "/assets/ui/Quest-Mark-Idle-16x16.png");
  }

  create() {
    this.portfolioData = this.registry.get("portfolioData");
    this.controls = this.registry.get("controls");
    this.reducedMotion = this.registry.get("reducedMotion");
    this.layout = worldLayout(this.portfolioData);

    const worldWidth = this.layout.width;
    const worldHeight = 540;

    // Set world bounds
    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

    // Parallax backgrounds
    this.backgrounds.push(
      this.add.tileSprite(0, 0, this.cameras.main.width, worldHeight, "bg-sky").setOrigin(0, 0).setScrollFactor(0).setDepth(-4)
    );
    this.backgrounds.push(
      this.add.tileSprite(0, 100, this.cameras.main.width, worldHeight, "bg-mountains").setOrigin(0, 0).setScrollFactor(0).setDepth(-3)
    );
    this.backgrounds.push(
      this.add.tileSprite(0, 150, this.cameras.main.width, worldHeight, "bg-trees1").setOrigin(0, 0).setScrollFactor(0).setDepth(-2)
    );
    this.backgrounds.push(
      this.add.tileSprite(0, 200, this.cameras.main.width, worldHeight, "bg-trees2").setOrigin(0, 0).setScrollFactor(0).setDepth(-1)
    );

    // Ground platforms
    this.platforms = this.physics.add.staticGroup();
    
    // Build the main ground
    for (let x = 0; x < worldWidth; x += 24) {
      const tileTop = this.platforms.create(x, worldHeight - 24, "tile-top") as Phaser.Physics.Arcade.Sprite;
      tileTop.setScale(1).refreshBody();
      tileTop.setDepth(1);
      
      const tileMid = this.platforms.create(x, worldHeight - 0, "tile-mid") as Phaser.Physics.Arcade.Sprite;
      tileMid.setScale(1).refreshBody();
      tileMid.setDepth(1);
    }

    // Elevated platforms throughout the level
    this.createElevatedPlatforms();

    // Create player
    this.player = createPlayer(this, 100, worldHeight - 80);
    setupPlayerAnimations(this);
    
    // Camera follows player
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    // Create interactive zones with content from JSON
    this.zones = createZones(this, this.portfolioData, this.layout);

    // Create NPCs
    this.createNPCs();

    // Setup interaction system
    this.interactionSystem = new InteractionSystem(this, this.player, this.zones, this.registry.get("onPanel"));

    // Colliders
    this.physics.add.collider(this.player, this.platforms);

    // Section labels
    this.createSectionLabels(worldHeight);

    // Decorative elements
    this.createDecorations(worldHeight);
    this.registry.get("onReady")();
  }

  private createElevatedPlatforms() {
    const worldHeight = 540;
    const platformPositions = [
      // Skills Cave area - elevated platforms
      { x: 1100, y: worldHeight - 120, width: 5 },
      { x: 1250, y: worldHeight - 180, width: 4 },
      { x: 1400, y: worldHeight - 140, width: 5 },
      
      // Projects Village area - platforms
      { x: 2200, y: worldHeight - 100, width: 4 },
      { x: 2500, y: worldHeight - 160, width: 5 },
      { x: 2800, y: worldHeight - 120, width: 4 },
      
      // Achievements Temple area
      { x: this.layout.achievements, y: worldHeight - 130, width: 6 },
      { x: this.layout.achievements + 300, y: worldHeight - 180, width: 5 },
      
      // Contact Terminal area
      { x: this.layout.contact - 300, y: worldHeight - 100, width: 8 },
    ];

    for (const plat of platformPositions) {
      for (let i = 0; i < plat.width; i++) {
        const tile = this.platforms.create(plat.x + i * 24, plat.y, "tile-top") as Phaser.Physics.Arcade.Sprite;
        tile.setScale(1).refreshBody();
        tile.setDepth(1);
      }
    }
  }

  private createNPCs() {
    const worldHeight = 540;
    const npcConfigs = [
      { key: "npc-village-lady", x: 300, y: worldHeight - 60, name: "Village Lady", dialogueKey: "villageLady" as const },
      { key: "npc-alchemist", x: 1200, y: worldHeight - 60, name: "Skill Alchemist", dialogueKey: "alchemist" as const },
      { key: "npc-miner", x: this.layout.projects + 350, y: worldHeight - 60, name: "Project Miner", dialogueKey: "miner" as const },
      { key: "npc-shaman", x: this.layout.achievements + 200, y: worldHeight - 60, name: "Achievement Shaman", dialogueKey: "shaman" as const },
    ];

    for (const config of npcConfigs) {
      const npc = this.add.sprite(config.x, config.y, config.key).setScale(2).setDepth(2);
      
      // Create NPC idle animation
      if (!this.anims.exists(`${config.key}-idle`)) {
        this.anims.create({
          key: `${config.key}-idle`,
          frames: this.anims.generateFrameNumbers(config.key, { start: 0, end: 3 }),
          frameRate: 6,
          repeat: -1,
        });
      }
      npc.play(`${config.key}-idle`);

      // Quest mark above NPC
      const questMark = this.add.image(config.x, config.y - 40, "quest-mark").setScale(1.5).setDepth(3);
      if (!this.reducedMotion) this.tweens.add({
        targets: questMark,
        y: config.y - 48,
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
      });

      // Add NPC as an interactive zone
      this.zones.push({
        id: `npc-${config.dialogueKey}`,
        type: "npc",
        x: config.x,
        y: config.y,
        radius: 50,
        data: {
          name: config.name,
          dialogues: this.portfolioData.npcDialogues[config.dialogueKey],
        },
        sprite: npc,
      });

    }
  }

  private createSectionLabels(worldHeight: number) {
    const sections = [
      { x: 150, text: "🌲 Spawn Forest" },
      { x: 1200, text: "💎 Skills Cave" },
      { x: this.layout.projects + 350, text: "🏘️ Projects Village" },
      { x: this.layout.achievements + 100, text: "🏛️ Achievements Temple" },
      { x: this.layout.contact - 100, text: "📡 Contact Terminal" },
    ];

    for (const section of sections) {
      this.add.text(section.x, worldHeight - 500, section.text, {
        fontFamily: "Minecraft, monospace",
        fontSize: "14px",
        color: "#a78bfa",
        stroke: "#000000",
        strokeThickness: 3,
      }).setDepth(5).setAlpha(0.8);
    }
  }

  private createDecorations(worldHeight: number) {
    // Spawn Forest decorations
    for (let i = 0; i < 5; i++) {
      this.add.image(200 + i * 150, worldHeight - 60, "lamp").setScale(1.5).setDepth(1);
    }

    // Fences in village area (covers full 2050-3490 project zone)
    for (let i = 0; i < 18; i++) {
      this.add.image(2050 + i * 80, worldHeight - 46, "fence").setScale(1.5).setDepth(0);
    }

    // Barrels and boxes spread across village
    this.add.image(2200, worldHeight - 54, "barrel").setScale(1.5).setDepth(1);
    this.add.image(2600, worldHeight - 54, "boxes").setScale(1.5).setDepth(1);
    this.add.image(3000, worldHeight - 54, "barrel").setScale(1.5).setDepth(1);
    this.add.image(3400, worldHeight - 54, "boxes").setScale(1.5).setDepth(1);

    // Temple gate
    this.add.image(this.layout.achievements - 100, worldHeight - 100, "gate").setScale(2).setDepth(1);

    // Flags  
    this.add.image(this.layout.achievements + 100, worldHeight - 200, "flag").setScale(2).setDepth(1);
    this.add.image(this.layout.achievements + 400, worldHeight - 200, "flag").setScale(2).setDepth(1);
  }

  update() {
    updatePlayer(this.player, this.interactionSystem.hasPanel ? { left: false, right: false, jump: false } : this.controls);
    if (!this.reducedMotion) {
      const scroll = this.cameras.main.scrollX;
      this.backgrounds.forEach((background, index) => {
        background.tilePositionX = scroll * (0.1 + index * 0.2);
      });
    }

    if (this.controls.interact) {
      this.controls.interact = false;
      this.interactionSystem.checkInteraction();
    }

    this.interactionSystem.updatePrompts();
  }
}
