const onePieceConfig = {
    id: "onepiece",
    tcgSlug: "one-piece",
    gameName: "One Piece Card Game",
    hasFinishes: true,
    // "Normal" = baskı eki yok: başlık, handle ve SKU havuzdaki gibi kalır.
    // Alternate Art / Full Art seçilirse tek tip biçim uygulanır:
    //   Başlık: "One Piece - Jinbe (OP07-045) (SR) [EN] (Alternate Art)"
    //   SKU: OP07-045-EN-AA, handle: ...-alternate-art
    // Havuzda kartın adında "(Parallel)" olmamalı; parallel kartlar bu finish ile girilir.
    finishes: ["Normal", "Alternate Art", "Full Art"],
    noFinish: "Normal",
    // custom.yuzey metafield'ı şimdilik yalnızca Pokémon için; One Piece'te doldurulmaz
    finishMetafield: false,
    finishCodes: {
        "Alternate Art": "AA",
        "Full Art": "FA"
    }
};
