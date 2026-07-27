class GoldenGiant {
    constructor(x, y) {
        this.x = x;
        this.y = y;

        this.radius = 60;          // Big enemy
        this.color = "#FFD700";    // Gold
        this.speed = 0.8;          // Slow but tanky
        this.hp = 300;             // High health

        this.shootCooldown = 0;
        this.shootRate = 120;      // Shoots every ~2 seconds
    }

    update(player) {
        // Move toward player
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 5) {
            this.x += (dx / dist) * this.speed;
            this.y += (dy / dist) * this.speed;
        }

        // Shooting logic
        if (this.shootCooldown <= 0) {
            this.shoot(player);
            this.shootCooldown = this.shootRate;
        } else {
            this.shootCooldown--;
        }
    }

    shoot(player) {
        const angle = Math.atan2(player.y - this.y, player.x - this.x);

        goldenProjectiles.push(new GoldenProjectile(
            this.x,
            this.y,
            angle
        ));
    }

    // -------------------------
    // GOLDEN GIANT DEATH DROPS
    // -------------------------
    dropUpgrades(player) {
        // +10 Speed
        player.speed += 10;

        // +10 Damage
        player.damage += 10;

        // +100% Faster Mana Regen
        player.manaRegen *= 2;

        // +100 HP
        player.maxHP += 100;
        player.hp += 100;

        // +50% HP Regen
        player.hpRegen *= 1.5;

        // Optional: floating text
        floatingTexts.push(new FloatingText(
            this.x,
            this.y,
            "+Golden Upgrades!",
            "#FFD700"
        ));
    }

    drawHPBar(ctx) {
        const barWidth = 80;
        const barHeight = 10;
        const x = this.x - barWidth / 2;
        const y = this.y - this.radius - 20;

        // Background (missing HP)
        ctx.fillStyle = "red";
        ctx.fillRect(x, y, barWidth, barHeight);

        // Current HP
        const hpPercent = Math.max(this.hp / 300, 0);
        ctx.fillStyle = "#FFD700"; // gold
        ctx.fillRect(x, y, barWidth * hpPercent, barHeight);

        // Border
        ctx.strokeStyle = "black";
        ctx.strokeRect(x, y, barWidth, barHeight);
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        this.drawHPBar(ctx);
    }
}
