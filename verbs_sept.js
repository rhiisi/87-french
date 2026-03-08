// verbs.js
// 将所有动词合并到一个字典中，key 为动词原形，value 为变位列表
const verbDatabase = {
 "ÊTRE": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "suis" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "es" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "est" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "sommes" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "êtes" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "sont" }
    ],
    "AVOIR": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "ai" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "as" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "a" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "avons" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "avez" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "ont" }
    ],
    "ALLER": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "vais" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "vas" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "va" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "allons" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "allez" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "vont" }
    ],
    "POUVOIR": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "peux" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "peux" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "peut" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "pouvons" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "pouvez" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "peuvent" }
    ],
    "VOULOIR": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "veux" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "veux" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "veut" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "voulons" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "voulez" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "veulent" }
    ],
    "DEVOIR": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "dois" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "dois" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "doit" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "devons" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "devez" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "doivent" }
    ],
    "SAVOIR": [
        { p: "JE", t: "直陈式现在时（Présent）", a: "sais" },
        { p: "TU", t: "直陈式现在时（Présent）", a: "sais" },
        { p: "IL/ELLE/ON", t: "直陈式现在时（Présent）", a: "sait" },
        { p: "NOUS", t: "直陈式现在时（Présent）", a: "savons" },
        { p: "VOUS", t: "直陈式现在时（Présent）", a: "savez" },
        { p: "ILS/ELLES", t: "直陈式现在时（Présent）", a: "savent" }
    ]
};

// 为了兼容旧程序（如果某些地方还在引用 DB），保留一个指向所有题目的扁平化数组
const DB = Object.values(verbDatabase).flat().map((item, index) => {
    // 自动为扁平化数组添加动词信息（如果需要的话）
    return item;
});