import * as fs from "node:fs/promises";

export const exerciceSixPartOne = async (filePath: string) => {
    const data = await fs.readFile(filePath, "utf8");
    const lines: string[] = data.split("\n")
    let cpt: {[key: string] : number } = {}
    lines.forEach(l => {
        const [left, right] = l.split("-")
        const rightElements = right.split(",")
        cpt[left] = cpt[left] ? cpt[left] + rightElements.length : rightElements.length
        rightElements.forEach(e => {
            cpt[e] = cpt[e] ? cpt[e] + 1 : 1
        })
    })
    const sorted = Object.entries(cpt).sort((a, b) => b[1] - a[1])
    return parseInt(sorted[0][0])
}

export const exerciceSixPartTwo = async (filePath: string) => {
    const data = await fs.readFile(filePath, "utf8");
    const line: string = data.replaceAll("\n", "")
    return 0
}