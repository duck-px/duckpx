// The whole content of the QR code: 8 characters after "#". version(2) device(1) system(2) error(2) check(1), base 36.
// The numbers are the firmware's (workspace/all/settings/report_core.c): only add to the ends of these lists.
"use strict";
const DEVICES = ["TrimUI Brick Pro", "TrimUI Brick", "TrimUI Smart Pro", "TrimUI Smart Pro S"];
const SYSTEMS = ["", "Game Boy", "Game Boy Color", "Game Boy Advance", "Game Boy Advance (mGBA)", "Super Game Boy", "NES", "Famicom Disk System", "Super Nintendo", "Super Nintendo (Supafaust)", "Nintendo 64", "Nintendo DS", "Virtual Boy", "Pokémon mini", "Mega Drive", "Sega (Genesis Plus GX)", "Master System", "Game Gear", "SG-1000", "Sega CD", "Sega 32X", "Dreamcast", "Dreamcast Lite", "PlayStation", "PlayStation (SwanStation)", "PSP", "PC Engine", "Neo Geo Pocket", "Neo Geo Pocket Color", "WonderSwan", "Atari Lynx", "Atari 2600", "Atari 5200", "Atari 7800", "ColecoVision", "PICO-8", "Doom", "Neo Geo", "Neo Geo CD", "CPS-1", "CPS-2", "CPS-3", "FinalBurn Neo", "MAME", "Порты", "Amiga", "Amstrad CPC", "Commodore 64", "Commodore 128", "Commodore PET", "Commodore Plus/4", "Commodore VIC-20", "MSX", "DOS", "Дополнения"];
const ERRORS = ["", "архив игры повреждён", "эмулятор не принял игру", "не хватило памяти для распаковки", "не хватает файла BIOS", "в архиве нет подходящей игры", "не запустился эмулятор", "не запустилась графика эмулятора", "не читается файл игры", "не записалось сохранение", "не загрузилось сохранение", "программа закрылась сама", "на карте нет места", "карта закрыта для записи"];
const b36 = (n, w) => n.toString(36).toUpperCase().padStart(w, "0");
const check = s => b36([...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 36, 7), 1);
function encode(ru, dev, sys, err) { const s = b36(ru, 2) + b36(dev, 1) + b36(sys, 2) + b36(err, 2); return s + check(s); }
function decode(s) {
	if (!/^[0-9A-Z]{8}$/.test(s) || check(s.slice(0, 7)) !== s[7]) return null;
	const n = (a, b) => parseInt(s.slice(a, b), 36);
	return {ru: n(0, 2) ? "ru" + n(0, 2) : "", dev: DEVICES[n(2, 3)] || "", sys: SYSTEMS[n(3, 5)] || "", err: ERRORS[n(5, 7)] || ""};
}
if (typeof module !== "undefined") module.exports = {encode, decode, SYSTEMS, ERRORS};
