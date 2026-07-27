// =========================
// SAVE SYSTEM (MODULAR)
// =========================

function saveGame() {
    const data = {
        speed: player.speed,
        damage: player.damage,
        mana: player.mana,
        manaRegen: player.manaRegen,
        hp: player.hp,
        maxHP: player.maxHP,
        hpRegen: player.hpRegen,
        level: player.level,
        xp: player.xp,
        class: player.className,   // if your game uses classes
        upgrades: player.upgrades  // if your game tracks upgrades
    };

    localStorage.setItem("ShapeSummonSave", JSON.stringify(data));
}

function loadGame() {
    const raw = localStorage.getItem("ShapeSummonSave");
    if (!raw) return;

    const data = JSON.parse(raw);

    player.speed = data.speed ?? player.speed;
    player.damage = data.damage ?? player.damage;
    player.mana = data.mana ?? player.mana;
    player.manaRegen = data.manaRegen ?? player.manaRegen;
    player.hp = data.hp ?? player.hp;
    player.maxHP = data.maxHP ?? player.maxHP;
    player.hpRegen = data.hpRegen ?? player.hpRegen;
    player.level = data.level ?? player.level;
    player.xp = data.xp ?? player.xp;

    if (data.class) player.className = data.class;
    if (data.upgrades) player.upgrades = data.upgrades;
}

// Auto‑load on start
window.addEventListener("load", loadGame);

// Auto‑save every 5 seconds
setInterval(saveGame, 5000);
