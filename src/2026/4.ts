import * as fs from "node:fs/promises";

export const isPatternPossible = (input: string, pattern: string) => {
    if (pattern.length === 0) return input.length === 0;

    const patternColors = pattern.split("");
    for (let start = 0; start < input.length; start += pattern.length) {
        const block = input.slice(start, start + pattern.length);

        for (let position = 0; position < block.length; position++) {
            const color = block[position];
            if (color === "?") continue;

            // Une couleur lisible complète la même case du motif pour tous les blocs.
            if (patternColors[position] === "?") {
                patternColors[position] = color;
            }

            if (patternColors[position] !== color) return false;
        }
    }

    return true;
};

export const getPatternSize = (barcode: string): number => {
    for (let size = 1; size < barcode.length; size++) {
        const pattern = barcode.slice(0, size);
        if (isPatternPossible(barcode, pattern)) return size;
    }

    return Math.max(1, barcode.length);
};

export const exerciceFourPartOne = async (filePath: string) => {
    const data = await fs.readFile(filePath, "utf8");
    const lines: string[] = data.split("\n")
    let cpt = 0
    lines.forEach(l => {
        cpt += getPatternSize(l)
    })
    return cpt
}

export const exerciceFourPartTwo = async (filePath: string) => {
    const data = await fs.readFile(filePath, "utf8");
    const line: string = data.replaceAll("\n", "")
    return getPatternSize(line)
}