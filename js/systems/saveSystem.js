// =====================================================
// SAVE SYSTEM (SAFE VERSION)
// =====================================================

function saveGame() {
    const data = {
        x: p.x,
        y: p.y, 
        r: p.r,
        s: p.s,
        hp: p.hp,
        maxHp: p.maxHp,
        regen: p.regen,
        mana: p.mana,
        maxMana: p.maxMana,
        mRegen: p.mRegen,
        lvl: p.lvl,
        xp: p.xp,
        xpNext: p.xpNext,
        dmg: p.dmg,
        sCost: p.sCost,
        shCost: p.shCost,
        spdBoost: p.spdBoost,
        multi: p.multi,
        multiCount: p.multiCount,
        shootDelay: p.shootDelay,
        summons: sums.map(s => ({
            x: s.x,
            y: s.y,
            r: s.r,
            col: s.col,
            sh: s.sh,
            hp: s.hp
        }))
    };

    localStorage.setItem("ShapeSummonSave", JSON.stringify(data));
}

function loadGame() {
    try {
        const raw = localStorage.getItem("ShapeSummonSave");
        if (!raw) return;

        const data = JSON.parse(raw);

        Object.assign(p, {
            x: data.x ?? p.x,
            y: data.y ?? p.y,
            r: data.r ?? p.r,
            s: data.s ?? p.s,
            hp: data.hp ?? p.hp,
            maxHp: data.maxHp ?? p.maxHp,
            regen: data.regen ?? p.regen,
            mana: data.mana ?? p.mana,
            maxMana: data.maxMana ?? p.maxMana,
            mRegen: data.mRegen ?? p.mRegen,
            lvl: data.lvl ?? p.lvl,
            xp: data.xp ?? p.xp,
            xpNext: data.xpNext ?? p.xpNext,
            dmg: data.dmg ?? p.dmg,
            sCost: data.sCost ?? p.sCost,
            shCost: data.shCost ?? p.shCost,
            spdBoost: data.spdBoost ?? p.spdBoost,
            multi: data.multi ?? p.multi,
            multiCount: data.multiCount ?? p.multiCount,
            shootDelay: data.shootDelay ?? p.shootDelay
        });

        sums = (data.summons || []).map(s => ({
            x: s.x,
            y: s.y,
            r: s.r,
            col: s.col,
            sh: s.sh,
            hp: s.hp
        }));
    } catch (e) {
        console.error("Load failed:", e);
    }
}

// Call once at start
loadGame();

// Auto-save every 5 seconds
setInterval(saveGame, 5000);

// =====================================================
// END SAVE SYSTEM
// =====================================================
